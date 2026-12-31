import * as fs from 'node:fs'
import * as path from 'node:path'
import ts from 'typescript'
import { components } from '../src/data/registry.ts'
import { BY_COMPONENT, BY_NAME } from './prop-descriptions.ts'

/*
 * 컴포넌트 문서 Web 탭의 import 줄과 props 표를 소스에서 읽어 src/data/component-api.ts로 굽는다.
 * 손으로 적은 props 표는 컴포넌트를 고칠 때마다 낡는다 — 이 저장소가 개수와 목록에서
 * 여러 번 겪은 일이다. 그래서 TypeScript가 아는 실제 타입에서 뽑는다.
 *
 * 무엇을 props로 보는가:
 * - 이 저장소(src)나 Radix 같은 라이브러리가 선언한 prop은 한 줄씩 적는다.
 * - @types/react가 선언한 HTML 기본 속성(onClick, aria-* 등)은 수백 개라 늘어놓지 않고
 *   className 한 줄과 나머지 속성 한 줄로 묶는다.
 * 기본값은 함수 매개변수의 구조 분해 기본값과 cva의 defaultVariants에서 읽는다.
 * 설명은 scripts/prop-descriptions.ts의 해요체 설명을 쓴다. 설명이 없는 이름이 나오면 멈춘다.
 *
 * 이 파일은 만들기만 한다. 파일에 쓰는 일은 generate-component-api.ts가, 쓴 파일이
 * 지금 소스와 같은지 보는 일은 component-api-parity.test.ts가 맡는다.
 * 실행: npm run generate:component-api (npm run registry에도 들어 있다)
 */

const ROOT = path.resolve(import.meta.dirname, '..')
const registryJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'registry.json'), 'utf8')) as {
  items: { name: string; type: string; files?: { path: string }[] }[]
}

/* 타입 검사기는 만들 때마다 새로 연다. 아래 도우미 함수들이 이 값을 읽는다 */
let checker: ts.TypeChecker

type Prop = { name: string; type: string; default?: string; description: string }

/** '| undefined'와 cva가 붙이는 '| null'은 선택 prop이라는 뜻일 뿐이라 표에서 뺀다 */
function cleanType(text: string): string {
  /* 안쪽 부품에 넘기는 속성 묶음은 HTML 속성 합집합이 길게 펼쳐진다. 어느 요소의 속성인지만 남긴다 */
  const element = text.match(/^\(?ClassAttributes<HTML(\w*)Element>/)?.[1]
  if (element !== undefined) return `React.HTMLAttributes<HTML${element}Element>`
  return text
    .split(' | ')
    .filter((part) => part !== 'undefined' && part !== 'null')
    .join(' | ')
    .replace(/"/g, "'")
}

/**
 * 타입 글. 문자열 값 몇 개로 이루어진 별칭(CalendarSize 같은)은 이름 대신 값을 늘어놓는다 —
 * 표를 읽는 쪽이 별칭 선언을 찾아갈 필요가 없고, Playground 코드도 고를 수 있는 값을 안다.
 */
function typeText(type: ts.Type): string {
  if (type.isUnion()) {
    const members = type.types.filter((member) => !(member.flags & (ts.TypeFlags.Undefined | ts.TypeFlags.Null)))
    if (members.length > 0 && members.every((member) => member.isStringLiteral())) {
      return members.map((member) => `'${(member as ts.StringLiteralType).value}'`).join(' | ')
    }
  }
  return cleanType(checker.typeToString(type, undefined, ts.TypeFormatFlags.NoTruncation))
}

/** 파일 안의 cva defaultVariants. 같은 이름이 서로 다른 값으로 두 번 나오면 고를 수 없어 뺀다 */
function cvaDefaults(source: ts.SourceFile): Map<string, string> {
  const found = new Map<string, string | null>()
  const visit = (node: ts.Node) => {
    if (ts.isPropertyAssignment(node) && node.name.getText(source) === 'defaultVariants' && ts.isObjectLiteralExpression(node.initializer)) {
      for (const property of node.initializer.properties) {
        if (!ts.isPropertyAssignment(property)) continue
        const key = property.name.getText(source).replace(/['"]/g, '')
        const value = property.initializer.getText(source).replace(/"/g, "'")
        const before = found.get(key)
        found.set(key, before === undefined || before === value ? value : null)
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
  return new Map([...found].filter((entry): entry is [string, string] => entry[1] !== null))
}

/** 함수 컴포넌트의 첫 매개변수 구조 분해 기본값 */
function bindingDefaults(declaration: ts.Node, source: ts.SourceFile): Map<string, string> {
  const result = new Map<string, string>()
  const fn = ts.isVariableDeclaration(declaration) ? declaration.initializer : declaration
  if (!fn || !(ts.isFunctionDeclaration(fn) || ts.isArrowFunction(fn) || ts.isFunctionExpression(fn))) return result
  const first = fn.parameters[0]
  if (!first || !ts.isObjectBindingPattern(first.name)) return result
  for (const element of first.name.elements) {
    if (!element.initializer) continue
    const key = (element.propertyName ?? element.name).getText(source)
    result.set(key, element.initializer.getText(source).replace(/"/g, "'"))
  }
  return result
}

/** 나머지 속성이 어느 요소의 것인지. 매개변수 타입(별칭이면 그 선언)에서 ComponentProps<...>를 찾는다 */
function restType(declaration: ts.Node, source: ts.SourceFile): string | undefined {
  const fn = ts.isVariableDeclaration(declaration) ? declaration.initializer : declaration
  if (!fn || !(ts.isFunctionDeclaration(fn) || ts.isArrowFunction(fn) || ts.isFunctionExpression(fn))) return undefined
  let text = fn.parameters[0]?.type?.getText(source) ?? ''
  const alias = text.match(/^(\w+)$/)?.[1]
  if (alias) {
    const target = source.statements.find(
      (statement) => (ts.isTypeAliasDeclaration(statement) || ts.isInterfaceDeclaration(statement)) && statement.name.text === alias,
    )
    if (target) text = target.getText(source)
  }
  const match = text.match(/(?:React\.)?ComponentProps(?:WithoutRef)?<\s*('[\w-]+'|typeof [\w.]+)\s*>/)
  return match ? `React.ComponentProps<${match[1]}>` : undefined
}

let missing: string[] = []

function describe(componentId: string, name: string): string {
  const text = BY_COMPONENT[componentId]?.[name] ?? BY_NAME[name]
  if (!text) missing.push(`${componentId}.${name}`)
  return text ?? ''
}

type Api = {
  importLine: string
  component: string
  props: Prop[]
  rest?: string
  parts: Record<string, Record<string, string>>
  defaults: Record<string, Record<string, string>>
}

/** src/data/component-api.ts에 들어갈 글 전체를 만든다. 설명이 없는 prop이 있으면 멈춘다 */
export function buildComponentApi(): string {
  const parsed = ts.getParsedCommandLineOfConfigFile(path.join(ROOT, 'tsconfig.app.json'), {}, {
    ...ts.sys,
    onUnRecoverableConfigFileDiagnostic: (diagnostic) => {
      throw new Error(ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'))
    },
  })
  if (!parsed) throw new Error('tsconfig.app.json을 읽지 못했다')
  const program = ts.createProgram(parsed.fileNames, parsed.options)
  checker = program.getTypeChecker()
  missing = []

  const api: Record<string, Api> = {}

  for (const meta of components) {
    const item = registryJson.items.find((entry) => entry.name === meta.id && entry.type === 'registry:ui')
    const file = item?.files?.[0]?.path
    if (!file) throw new Error(`registry.json에 ${meta.id}의 파일이 없다`)
    const source = program.getSourceFile(path.join(ROOT, file))
    if (!source) throw new Error(`${file}을 읽지 못했다`)
    const moduleSymbol = checker.getSymbolAtLocation(source)
    if (!moduleSymbol) throw new Error(`${file}에 내보내기가 없다`)

    const defaultsFromCva = cvaDefaults(source)
    const valueExports: string[] = []
    const parts: Api['parts'] = {}
    const defaults: Api['defaults'] = {}
    const perPart: Record<string, { props: Prop[]; rest?: string; hasDom: boolean }> = {}

    for (const exported of checker.getExportsOfModule(moduleSymbol)) {
      const symbol = exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported
      if (!(symbol.flags & ts.SymbolFlags.Value)) continue
      valueExports.push(exported.name)
      if (!/^[A-Z]/.test(exported.name)) continue
      const declaration = symbol.valueDeclaration
      if (!declaration) continue
      const signature = checker.getTypeOfSymbolAtLocation(symbol, declaration).getCallSignatures()[0]
      if (!signature) continue
      const parameter = signature.parameters[0]
      const bindings = bindingDefaults(declaration, source)
      const props: Prop[] = []
      const partTypes: Record<string, string> = {}
      let hasDom = false
      if (parameter) {
        const parameterType = checker.getTypeOfSymbolAtLocation(parameter, declaration)
        for (const property of parameterType.getProperties()) {
          const declaredIn = property.declarations?.[0]?.getSourceFile().fileName ?? ''
          if (declaredIn.includes('/@types/react/')) {
            hasDom = true
            continue
          }
          const type = typeText(checker.getTypeOfSymbolAtLocation(property, declaration))
          /*
           * Playground 코드에 넣을 수 있는 것은 정해진 문자열 값, boolean, number뿐이라 그것만 남긴다.
           * Table 고정 칸의 sticky처럼 boolean에 문자열 값 몇 개를 더한 것도 같은 부류로 본다.
           */
          if (/^(boolean \| )?'[^']*'( \| '[^']*')*$/.test(type) || type === 'boolean' || type === 'number') partTypes[property.name] = type
          props.push({
            name: property.name,
            type,
            default: bindings.get(property.name) ?? (declaredIn.includes('/node_modules/') ? undefined : defaultsFromCva.get(property.name)),
            description: '',
          })
        }
      }
      parts[exported.name] = partTypes
      const partDefaults = Object.fromEntries(
        props.filter((prop) => prop.default !== undefined).map((prop) => [prop.name, prop.default as string]),
      )
      if (Object.keys(partDefaults).length > 0) defaults[exported.name] = partDefaults
      perPart[exported.name] = { props, rest: restType(declaration, source), hasDom }
    }

    /* 표에 올릴 컴포넌트는 문서 이름과 같은 내보내기다. 없으면(Radio의 RadioGroup처럼) 첫 컴포넌트 */
    const wanted = meta.name.replace(/\s+/g, '')
    const component = perPart[wanted] ? wanted : Object.keys(perPart)[0]
    if (!component) throw new Error(`${meta.id}에서 컴포넌트를 찾지 못했다`)
    const main = perPart[component]

    const props = main.props.map((prop) => ({ ...prop, description: describe(meta.id, prop.name) }))
    if (main.hasDom && !props.some((prop) => prop.name === 'className')) {
      props.push({ name: 'className', type: 'string', description: describe(meta.id, 'className') })
    }

    const values = valueExports.filter((name) => /^[A-Z]/.test(name) && perPart[name])
    api[meta.id] = {
      importLine: `import { ${values.join(', ')} } from '@/components/ui/${path.basename(file, '.tsx')}'`,
      component,
      props,
      rest: main.hasDom ? (main.rest ?? 'React.HTMLAttributes<HTMLElement>') : undefined,
      parts,
      defaults,
    }
  }

  if (missing.length > 0) {
    throw new Error(`설명이 없는 prop ${missing.length}개. scripts/prop-descriptions.ts에 더한다:\n${missing.join('\n')}`)
  }

  /* 아래 두 템플릿의 내용은 들여쓰지 않는다. 들여쓰면 생성 파일의 글이 바뀐다 */
  const header = `/*
 * 생성 파일이다. 손으로 고치지 않는다.
 * scripts/generate-component-api.ts가 src/components/ui의 실제 타입에서 읽어 만든다.
 * 컴포넌트를 고친 뒤 npm run generate:component-api(또는 npm run registry)로 다시 굽는다.
 */
`
  const body = `export type ApiProp = { name: string; type: string; default?: string; description: string }

export type ComponentApi = {
  /** 이 파일의 컴포넌트를 모두 가져오는 import 한 줄 */
  importLine: string
  /** props 표에 올린 컴포넌트 */
  component: string
  props: ApiProp[]
  /** 나머지 속성이 따르는 타입. HTML 속성을 받지 않으면 없다 */
  rest?: string
  /** 부품별 prop 이름과 타입. Playground 코드에 고른 옵션을 넣을 때 쓴다 */
  parts: Record<string, Record<string, string>>
  /** 부품별 기본값. 고른 옵션이 기본값이면 코드에 적지 않는다 */
  defaults: Record<string, Record<string, string>>
}

export const componentApi: Record<string, ComponentApi> = ${JSON.stringify(api, null, 2)}
`
  return header + '\n' + body
}

/** 만든 글이 놓이는 파일 */
export const COMPONENT_API_PATH = path.join(ROOT, 'src/data/component-api.ts')
