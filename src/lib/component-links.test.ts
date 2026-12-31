import { describe, expect, it } from 'vitest'
import { linkComponentNames } from '@/lib/component-links'

describe('linkComponentNames', () => {
  it('이름마다 처음 나온 자리 하나만 잇는다', () => {
    const parts = linkComponentNames('Select와 Radio를 바꿔 쓰지 않아요. Select는 여럿 중 하나예요.')
    expect(parts.filter((part) => part.id).map((part) => part.id)).toEqual(['select', 'radio'])
    expect(parts.map((part) => part.text).join('')).toBe('Select와 Radio를 바꿔 쓰지 않아요. Select는 여럿 중 하나예요.')
  })

  it('긴 이름을 먼저 맞추고 지금 문서의 컴포넌트는 잇지 않는다', () => {
    const parts = linkComponentNames('Alert Dialog가 아니면 Dialog를 써요', 'dialog')
    expect(parts.filter((part) => part.id).map((part) => part.id)).toEqual(['alert-dialog'])
  })

  it('식별자 안의 이름이나 Item은 잇지 않는다', () => {
    const parts = linkComponentNames('TableHead와 CheckboxItem, 그리고 Item 규칙')
    expect(parts.some((part) => part.id)).toBe(false)
  })
})
