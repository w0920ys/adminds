import { componentApi } from '@/data/component-api'
import { componentUsage } from '@/data/component-usage'
import type { ComponentCode, ComponentMeta } from '@/data/registry'

/*
 * 컴포넌트 문서 Web 탭의 Code 절 내용. registry.ts에 손으로 쓴 code가 있으면 그것을
 * 쓰고(Button, Code Block), 없으면 소스에서 구운 component-api.ts와 component-usage.ts를
 * 엮는다.
 */

/** 다른 컴포넌트 이름 → 그 컴포넌트가 든 파일의 import 경로. 사용 예가 빌려 쓰는 컴포넌트의 import를 더할 때 쓴다 */
const importPathOf = new Map<string, string>()
for (const api of Object.values(componentApi)) {
  const match = api.importLine.match(/^import \{ (.+) \} from '(.+)'$/)
  if (!match) continue
  for (const name of match[1].split(', ')) importPathOf.set(name, match[2])
}

/** 사용 예가 쓰는 태그 이름 */
function usedTags(usage: string): string[] {
  return [...new Set([...usage.matchAll(/<([A-Z]\w*)/g)].map((match) => match[1]))]
}

/**
 * import 줄. 이 컴포넌트 파일의 내보내기 전부에, 사용 예가 빌려 쓰는 다른 컴포넌트(Dialog
 * 사용 예의 Button처럼)의 import를 한 줄씩 더한다.
 */
function importLines(componentId: string, usage: string): string {
  const own = componentApi[componentId].importLine
  const ownNames = new Set(own.match(/\{ (.+) \}/)?.[1].split(', ') ?? [])
  const borrowed = new Map<string, string[]>()
  for (const tag of usedTags(usage)) {
    if (ownNames.has(tag)) continue
    const from = importPathOf.get(tag)
    if (!from) continue
    borrowed.set(from, [...(borrowed.get(from) ?? []), tag])
  }
  return [own, ...[...borrowed].map(([from, names]) => `import { ${names.join(', ')} } from '${from}'`)].join('\n')
}

export function getComponentCode(meta: ComponentMeta): ComponentCode | undefined {
  if (meta.code) return meta.code
  const api = componentApi[meta.id]
  const usage = componentUsage[meta.id]
  if (!api || !usage) return undefined
  return {
    import: importLines(meta.id, usage),
    usage,
    props: [
      ...api.props,
      ...(api.rest
        ? [
            {
              name: '...props',
              type: api.rest,
              description: 'aria-label처럼 바깥 요소가 받는 나머지 속성을 그대로 받아요.',
            },
          ]
        : []),
    ],
  }
}

/** 고른 옵션 하나를 JSX 속성 글로 바꾼다. 기본값이거나 넣을 수 없는 값이면 null */
function attribute(name: string, value: string, type: string, defaultValue: string | undefined): string | null {
  if (defaultValue !== undefined && defaultValue.replace(/'/g, '') === value) return null
  if (type === 'boolean') {
    if (value === 'true' || value === 'on') return name
    return null
  }
  if (type === 'number') return Number.isFinite(Number(value)) ? `${name}={${value}}` : null
  if (type.split(' | ').includes(`'${value}'`)) return `${name}="${value}"`
  return null
}

/**
 * 사용 예에서 part의 첫 여는 태그를 찾아 name 속성을 next로 바꾼다(next가 null이면 지운다).
 * 속성 값 안에 '=>'처럼 '>'가 들어갈 수 있어 정규식 대신 중괄호와 따옴표를 세며 태그 끝을 찾는다.
 */
function setAttribute(source: string, part: string, name: string, next: string | null): string {
  const start = source.search(new RegExp(`<${part}(?=[\\s/>])`))
  if (start === -1) return source
  let depth = 0
  let quote: string | null = null
  let end = start + part.length + 1
  for (; end < source.length; end++) {
    const char = source[end]
    if (quote) {
      if (char === quote) quote = null
    } else if (char === '"' || char === "'") quote = char
    else if (char === '{') depth++
    else if (char === '}') depth--
    else if (char === '>' && depth === 0) break
  }
  const selfClose = source[end - 1] === '/'
  const attrs = source.slice(start + part.length + 1, selfClose ? end - 1 : end)
  const without = attrs.replace(new RegExp(`\\s${name}(=("[^"]*"|\\{[^}]*\\}))?(?=\\s|$)`), '')
  const tag = `<${part}${next ? ` ${next}` : ''}${without}${selfClose ? '/' : ''}>`
  return source.slice(0, start) + tag + source.slice(end + 1)
}

/**
 * Playground에서 고른 옵션을 사용 예에 넣은 코드. 옵션 이름이 어느 부품의 prop이면 사용 예에서
 * 그 부품의 첫 태그에 속성을 넣거나 바꾼다. state나 layout처럼 prop이 아닌 옵션은 코드에 없다.
 */
export function playgroundCode(meta: ComponentMeta, options: Record<string, string>): string | undefined {
  const code = getComponentCode(meta)
  const api = componentApi[meta.id]
  if (!code || !api) return undefined
  let result = code.usage
  for (const property of meta.properties) {
    const value = options[property.name]
    if (value === undefined) continue
    const part = Object.keys(api.parts).find(
      (name) => property.name in api.parts[name] && new RegExp(`<${name}[\\s/>]`).test(result),
    )
    if (!part) continue
    const type = api.parts[part][property.name]
    const next = attribute(property.name, value, type, api.defaults[part]?.[property.name])
    result = setAttribute(result, part, property.name, next)
  }
  return result
}
