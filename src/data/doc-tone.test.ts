import { describe, expect, it } from 'vitest'
import llmsTxt from '../../public/llms.txt?raw'
import propDescriptions from '../../scripts/prop-descriptions.ts?raw'
import navConfig from '../components/layout/nav-config.ts?raw'
import installCommands from '../routes/get-started/install-commands.ts?raw'
import principles from '../routes/get-started/principles.ts?raw'
import sectionRoles from '../routes/get-started/section-roles.ts?raw'
import componentApi from './component-api.ts?raw'
import patterns from './patterns.ts?raw'
import registry from './registry.ts?raw'
import releases from './releases.ts?raw'

/*
 * 문서 사이트의 글은 해요체로 쓰고, 가운뎃점, 줄표, 화살표, 원문자를 쓰지 않는다
 * (Writing 문서의 '이 문서 사이트의 말투'와 Notation). 문서 데이터 파일의 한글
 * 문자열과 llms.txt를 읽어 어긋난 문장을 찾는다.
 *
 * 문자열 안에서 따옴표나 백틱으로 감싼 부분은 제품 문구, 코드, 값 표기라 건너뛴다.
 * 예를 들어 '삭제하시겠습니까'를 예로 든 지침 문장이나 '—'를 넣으라는 안내는 통과한다.
 * 숫자 사이의 엔대시(360–743 같은 범위)도 값 표기로 본다.
 */

const RULES: [name: string, pattern: RegExp][] = [
  ['합니다체', /[가-힣](?:니다|니까)(?=\s*[.!?):(,]|\s*$)/g],
  ['-다 종결', /(?:[가-힣](?<!니)|(?<=[A-Za-z0-9)\]>]))다(?=\s*[.!?):(]|\s*$)/g],
  ['-는가 의문', /[가-힣](?:는가|인가)(?=\s*[.!?):(,]|\s*$)/g],
  ['가운뎃점', /·/g],
  ['줄표', /—|(?<!\d)–|–(?!\d)/g],
  ['화살표', /[→←↑↓⇒⟶↗]/g],
  ['원문자', /[①-⑳※]/g],
]

const INNER_QUOTE = /`[^`]*`|‘[^’]*’|“[^”]*”|\\'[^'\\]*\\'|'[^'\n]*'|"[^"\n]*"/g

function findIssues(text: string): string[] {
  const masked = text.replace(INNER_QUOTE, (match) => ' '.repeat(match.length))
  const issues: string[] = []
  for (const [name, pattern] of RULES) {
    for (const match of masked.matchAll(pattern)) {
      const at = match.index ?? 0
      issues.push(`${name}: ${text.slice(Math.max(0, at - 24), at + 4)}`)
    }
  }
  return issues
}

/** 주석과 import 줄을 지운 소스에서 한글이 든 문자열 리터럴의 본문만 꺼낸다 */
function koreanStrings(source: string): string[] {
  const code = source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:'"])\/\/.*$/gm, '$1')
    .replace(/^import .*$/gm, '')
  const literal = /'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|\$\{[^}`]*\}|[^`\\])*`/g
  return [...code.matchAll(literal)].map((match) => match[0].slice(1, -1)).filter((body) => /[가-힣]/.test(body))
}

const SOURCES: Record<string, string> = {
  'src/data/registry.ts': registry,
  'src/data/patterns.ts': patterns,
  'src/data/releases.ts': releases,
  'src/data/component-api.ts': componentApi,
  'scripts/prop-descriptions.ts': propDescriptions,
  'src/routes/get-started/principles.ts': principles,
  'src/routes/get-started/section-roles.ts': sectionRoles,
  'src/routes/get-started/install-commands.ts': installCommands,
  'src/components/layout/nav-config.ts': navConfig,
}

describe('문서 글의 말투와 기호', () => {
  it('검사가 어긋난 문장을 잡고 맞는 문장은 통과시킨다', () => {
    expect(findIssues('버튼을 누르면 저장됩니다.')).toHaveLength(1)
    expect(findIssues('목록을 다시 불러온다.')).toHaveLength(1)
    expect(findIssues('어디서부터 읽는가')).toHaveLength(1)
    expect(findIssues('색·간격')).toHaveLength(1)
    expect(findIssues('저장해요 — 다시 열면 보여요')).toHaveLength(1)
    expect(findIssues('입력 → 저장')).toHaveLength(1)
    expect(findIssues('① 첫째')).toHaveLength(1)
    expect(findIssues("제목에 대상을 넣어요. 예: '홍길동을 삭제하시겠습니까'")).toHaveLength(0)
    expect(findIssues("값이 없으면 '—'를 넣어요")).toHaveLength(0)
    expect(findIssues('360–743px 구간에서 두 칸으로 놓여요.')).toHaveLength(0)
    expect(findIssues('릴리스 제목')).toHaveLength(0)
  })

  for (const [path, source] of Object.entries(SOURCES)) {
    it(`${path}의 한글 문자열이 해요체이고 특수기호가 없다`, () => {
      expect(koreanStrings(source).flatMap(findIssues)).toEqual([])
    })
  }

  it('public/llms.txt가 해요체이고 특수기호가 없다', () => {
    expect(llmsTxt.split('\n').flatMap(findIssues)).toEqual([])
  })
})
