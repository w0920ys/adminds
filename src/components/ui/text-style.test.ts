import { describe, expect, it } from 'vitest'

/**
 * adminds 컴포넌트의 글자는 Text Style 13개(tokens.css의 @utility text-*)로만
 * 정한다. 크기(text-16)와 굵기(font-medium)를 따로 붙이면 표에 없는 조합이
 * 조용히 생기고, Text Style이 묶어 둔 줄 간격과 자간이 풀린다. 그래서 컴포넌트
 * 소스에 날 크기 클래스, 굵기 클래스, 자간 클래스가 다시 나타나면 여기서 걸린다.
 *
 * 주석은 옛 이름을 설명할 수 있으므로 빼고 본다.
 */
const sources = import.meta.glob('./*.tsx', { query: '?raw', import: 'default', eager: true }) as Record<
  string,
  string
>

const RAW_CLASS = /(?<![\w-])(text-(?:11|12|14|16|18|20|22|24|28|32|40|48)|font-(?:bold|semibold|medium|normal)|tracking-(?:tighter|tight|wide|wider|widest))(?![\w-])/g

function withoutComments(source: string): string {
  return source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`])\/\/.*$/gm, '$1')
}

describe('컴포넌트 글자는 Text Style만 쓴다', () => {
  it('날 크기, 굵기, 자간 클래스가 없다', () => {
    const found = Object.entries(sources).flatMap(([file, source]) =>
      [...withoutComments(source).matchAll(RAW_CLASS)].map((match) => `${file}: ${match[1]}`),
    )
    expect(found).toEqual([])
  })

  it('견줄 컴포넌트 소스가 실제로 있다', () => {
    expect(Object.keys(sources).length).toBeGreaterThan(50)
  })
})
