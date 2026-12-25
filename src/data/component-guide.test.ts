import { describe, expect, it } from 'vitest'
import { components } from '@/data/registry'

/*
 * 컴포넌트 문서 Design 탭의 고정 절(When to use, Accessibility, Related)은 모든 문서에
 * 같은 자리로 선다. 한 문서라도 비면 그 문서만 절이 빠진 채 보이므로 여기서 막는다.
 *
 * related는 원자료에 함께 쓰거나 갈음하는 컴포넌트가 없으면 지어내지 않고 비운다. 비워 둔
 * 문서는 아래 목록에 이유와 함께 적는다. 목록에 없는 문서의 related가 비면 실패한다.
 */
const RELATED_NONE: Record<string, string> = {
  resizable: '원자료(문서, 예시, 소스)에 함께 쓰거나 갈음하는 컴포넌트가 없어요',
}

describe('컴포넌트 문서의 고정 절', () => {
  it('모든 컴포넌트가 whenToUse, whenNotToUse, accessibility를 하나 이상 갖는다', () => {
    const empty = components.flatMap((meta) =>
      (['whenToUse', 'whenNotToUse', 'accessibility'] as const)
        .filter((key) => meta[key].length === 0 || meta[key].some((line) => !line.trim()))
        .map((key) => `${meta.id}.${key}`),
    )
    expect(empty).toEqual([])
  })

  it('related는 비워 둔 이유가 적힌 문서를 빼고 하나 이상이다', () => {
    const empty = components.filter((meta) => meta.related.length === 0 && !RELATED_NONE[meta.id]).map((meta) => meta.id)
    expect(empty).toEqual([])
  })

  it('비워 둔 이유가 적힌 문서는 실제로 related가 비어 있다', () => {
    for (const id of Object.keys(RELATED_NONE)) {
      expect(components.find((meta) => meta.id === id)?.related, id).toEqual([])
    }
  })

  it('related는 있는 컴포넌트를 가리키고, 자기 자신이나 같은 컴포넌트를 두 번 가리키지 않는다', () => {
    const ids = new Set(components.map((meta) => meta.id))
    const wrong = components.flatMap((meta) => {
      const seen = new Set<string>()
      return meta.related.flatMap((item) => {
        const problems: string[] = []
        if (!ids.has(item.id)) problems.push(`${meta.id} → 없는 id ${item.id}`)
        if (item.id === meta.id) problems.push(`${meta.id} → 자기 자신`)
        if (seen.has(item.id)) problems.push(`${meta.id} → ${item.id} 두 번`)
        if (!item.why.trim()) problems.push(`${meta.id} → ${item.id} 이유 없음`)
        seen.add(item.id)
        return problems
      })
    })
    expect(wrong).toEqual([])
  })
})
