import { describe, expect, it } from 'vitest'
import { patterns } from '@/data/patterns'
import { components } from '@/data/registry'

/*
 * Usage와 Cases의 항목은 글 한 줄과 예시 한 칸이 짝이다. 예시 없이 글만 남은 항목은
 * 읽는 사람이 무엇을 보라는 것인지 알 수 없고, 동작이나 규칙을 적은 글이면 Guidelines가
 * 제자리다. 그래서 항목마다 문서 페이지의 renderExample이 그 id로 무언가를 그리는지 본다.
 *
 * renderExample은 페이지 안에 갇힌 함수라 부를 수 없어 소스를 읽는다. 'case 그 id:'가
 * 있어야 하고, 그 갈래가 곧장 return null이면 안 된다. 다음 case로 이어지는 빈 갈래는
 * 이어진 갈래가 그리므로 통과한다.
 */
const pageSources = import.meta.glob(['../routes/components/*Page.tsx', '../routes/patterns/*PatternPage.tsx'], {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const pascal = (id: string) =>
  id
    .split('-')
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join('')

function sourceOf(path: string): string {
  const source = pageSources[path]
  if (source === undefined) throw new Error(`${path}가 없다`)
  return source
}

/** 그 id의 case 갈래가 무언가를 그리는가 */
function rendersExample(source: string, id: string): boolean {
  const pattern = new RegExp(`case '${id}':`, 'g')
  for (const match of source.matchAll(pattern)) {
    let rest = source.slice((match.index ?? 0) + match[0].length)
    // 이어지는 빈 갈래(case 'a':\n case 'b':)는 건너뛰고 첫 문장을 본다
    for (;;) {
      const body = rest.replace(/^(\s|\/\*[\s\S]*?\*\/|\/\/[^\n]*)*/, '')
      const next = body.match(/^case '[^']*':/)
      if (!next) return !/^return null\b/.test(body)
      rest = body.slice(next[0].length)
    }
  }
  return false
}

describe('Usage와 Cases의 예시', () => {
  it('모든 컴포넌트 문서의 Usage, Cases 항목에 예시가 있다', () => {
    const missing = components.flatMap((meta) => {
      const source = sourceOf(`../routes/components/${pascal(meta.id)}Page.tsx`)
      return [...meta.usage, ...meta.cases]
        .filter((example) => !rendersExample(source, example.id))
        .map((example) => `${meta.id}: ${example.id}`)
    })
    expect(missing, '예시 없이 글만 있는 항목. 예시를 채우거나 Guidelines로 옮긴다').toEqual([])
  })

  it('모든 패턴 문서의 Cases 항목에 예시가 있다', () => {
    const missing = patterns.flatMap((meta) => {
      const source = sourceOf(`../routes/patterns/${pascal(meta.id)}PatternPage.tsx`)
      return meta.cases.filter((example) => !source.includes(`'${example.id}'`)).map((example) => `${meta.id}: ${example.id}`)
    })
    expect(missing).toEqual([])
  })

  it('검사가 빈 갈래와 return null을 가른다', () => {
    const source = "switch (id) {\n  case 'a':\n  case 'b':\n    return <X />\n  case 'c':\n    /* 이유 */\n    return null\n}"
    expect(rendersExample(source, 'a')).toBe(true)
    expect(rendersExample(source, 'b')).toBe(true)
    expect(rendersExample(source, 'c')).toBe(false)
    expect(rendersExample(source, 'd')).toBe(false)
  })
})
