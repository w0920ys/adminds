import { describe, expect, it } from 'vitest'
import tokensCss from '@/styles/tokens.css?raw'
import { stickySide, tableFadeMask, tableScrollEdges } from '@/lib/table'

describe('stickySide', () => {
  it('예전처럼 true를 준 표는 왼쪽 고정으로 읽는다', () => {
    expect(stickySide(true)).toBe('start')
    expect(stickySide('start')).toBe('start')
  })

  it('end를 줄 때만 오른쪽 고정이고, 주지 않으면 고정하지 않는다', () => {
    expect(stickySide('end')).toBe('end')
    expect(stickySide(false)).toBeUndefined()
    expect(stickySide(undefined)).toBeUndefined()
  })
})

const WIDE = { clientWidth: 1000, scrollWidth: 1300 }

describe('tableScrollEdges', () => {
  it('스크롤 처음에는 오른쪽에만 숨은 열이 있다', () => {
    const edges = tableScrollEdges({ ...WIDE, scrollLeft: 0, stickyStart: false, stickyEnd: false })
    expect(edges).toMatchObject({ hiddenStart: false, hiddenEnd: true })
  })

  it('끝까지 구르면 오른쪽 숨은 열이 없어지고 왼쪽에 생긴다', () => {
    const edges = tableScrollEdges({ ...WIDE, scrollLeft: 300, stickyStart: false, stickyEnd: false })
    expect(edges).toMatchObject({ hiddenStart: true, hiddenEnd: false })
  })

  it('소수점 폭에서 끝까지 굴러 1px 안쪽이 남아도 끝으로 본다', () => {
    const edges = tableScrollEdges({ ...WIDE, scrollLeft: 299.5, stickyStart: false, stickyEnd: false })
    expect(edges.hiddenEnd).toBe(false)
  })

  it('표가 그릇보다 좁으면 어느 쪽에도 숨은 열이 없다', () => {
    const edges = tableScrollEdges({ scrollLeft: 0, clientWidth: 1000, scrollWidth: 1000, stickyStart: true, stickyEnd: true })
    expect(edges).toEqual({ hiddenStart: false, hiddenEnd: false, fadeStart: false, fadeEnd: false })
  })

  it('고정 칸이 없는 쪽은 숨은 열이 있을 때 가장자리를 지운다', () => {
    const edges = tableScrollEdges({ ...WIDE, scrollLeft: 120, stickyStart: false, stickyEnd: false })
    expect(edges).toMatchObject({ fadeStart: true, fadeEnd: true })
  })

  it('고정 칸이 있는 쪽은 지우지 않고 그림자에 맡긴다', () => {
    const edges = tableScrollEdges({ ...WIDE, scrollLeft: 120, stickyStart: true, stickyEnd: true })
    expect(edges).toEqual({ hiddenStart: true, hiddenEnd: true, fadeStart: false, fadeEnd: false })
  })

  it('오른쪽만 고정한 표는 왼쪽은 지우고 오른쪽은 지우지 않는다', () => {
    const edges = tableScrollEdges({ ...WIDE, scrollLeft: 120, stickyStart: false, stickyEnd: true })
    expect(edges).toMatchObject({ fadeStart: true, fadeEnd: false })
  })
})

describe('tableFadeMask', () => {
  it('지울 쪽이 없으면 mask를 두지 않는다', () => {
    expect(tableFadeMask({ fadeStart: false, fadeEnd: false }, 20)).toBeUndefined()
  })

  it('양쪽을 지우던 예전 mask와 같은 값을 낸다', () => {
    expect(tableFadeMask({ fadeStart: true, fadeEnd: true }, 20)).toBe(
      'linear-gradient(to right, transparent, black 20px, black calc(100% - 20px), transparent)',
    )
  })

  it('한쪽만 지우면 다른 쪽은 끝까지 검정으로 둔다', () => {
    expect(tableFadeMask({ fadeStart: true, fadeEnd: false }, 20)).toBe(
      'linear-gradient(to right, transparent, black 20px, black calc(100% - 0px), black)',
    )
    expect(tableFadeMask({ fadeStart: false, fadeEnd: true }, 20)).toBe(
      'linear-gradient(to right, black, black calc(100% - 20px), transparent)',
    )
  })
})

describe('--shadow-sticky-edge 토큰', () => {
  /** 블록 하나의 본문. 같은 선택자가 여러 번 나오면 모두 이어 붙인다 */
  function blocks(selector: string): string {
    const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    return [...tokensCss.matchAll(new RegExp(`(?:^|\\n)${escaped} \\{([\\s\\S]*?)\\n\\}`, 'g'))].map((m) => m[1]).join('\n')
  }

  it('라이트와 다크에 같은 모양의 원시값이 한 벌씩 있다', () => {
    const light = blocks(':root').match(/--sticky-edge: ([^;]+);/)?.[1]
    const dark = blocks('.dark').match(/--sticky-edge: ([^;]+);/)?.[1]
    expect(light).toBe('inset 10px 0 8px -8px oklch(0 0 0 / 0.12)')
    expect(dark).toBe('inset 10px 0 8px -8px oklch(0 0 0 / 0.6)')
  })

  it('라이트 세기는 --shadow-popover와 같은 검정 12%다', () => {
    const popover = tokensCss.match(/--shadow-popover: [^;]*oklch\(0 0 0 \/ ([\d.]+)\)/)?.[1]
    const light = blocks(':root').match(/--sticky-edge: [^;]*oklch\(0 0 0 \/ ([\d.]+)\)/)?.[1]
    expect(light).toBe(popover)
  })

  it('역할 이름 --shadow-sticky-edge가 원시값을 받는다', () => {
    expect(blocks('@theme inline')).toContain('--shadow-sticky-edge: var(--sticky-edge);')
  })
})
