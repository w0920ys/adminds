import { describe, expect, it } from 'vitest'
import {
  findAppShellNavGroupId,
  isAppShellNavGroup,
  withActiveNavGroupOpen,
  type AppShellNavEntry,
} from '@/components/ui/app-shell'

const NAV: AppShellNavEntry[] = [
  { id: 'dashboard', label: '대시보드' },
  { id: 'orders', label: '주문/유저', items: [{ id: 'order', label: '주문 관리' }] },
  {
    id: 'settlement',
    label: '정산 관리',
    items: [
      { id: 'history', label: '정산 내역 조회' },
      { id: 'expert', label: '엑스퍼트 정산 관리' },
    ],
  },
]

describe('isAppShellNavGroup', () => {
  it('items가 있으면 묶음이다', () => {
    expect(isAppShellNavGroup(NAV[0])).toBe(false)
    expect(isAppShellNavGroup(NAV[1])).toBe(true)
  })
})

describe('findAppShellNavGroupId', () => {
  it('항목이 든 묶음을 찾는다', () => {
    expect(findAppShellNavGroupId(NAV, 'expert')).toBe('settlement')
  })

  it('묶음 밖 항목이나 없는 id, 비운 id는 undefined다', () => {
    expect(findAppShellNavGroupId(NAV, 'dashboard')).toBeUndefined()
    expect(findAppShellNavGroupId(NAV, 'nope')).toBeUndefined()
    expect(findAppShellNavGroupId(NAV, undefined)).toBeUndefined()
  })
})

describe('withActiveNavGroupOpen', () => {
  it('지금 화면의 묶음을 펼친 목록에 더한다', () => {
    expect(withActiveNavGroupOpen(NAV, ['orders'], 'expert')).toEqual(['orders', 'settlement'])
  })

  it('이미 펼쳤거나 묶음 밖이면 같은 배열을 돌려준다', () => {
    const open = ['settlement']
    expect(withActiveNavGroupOpen(NAV, open, 'history')).toBe(open)
    expect(withActiveNavGroupOpen(NAV, open, 'dashboard')).toBe(open)
  })

  it('평평한 nav에서는 아무것도 펼치지 않는다', () => {
    const flat: AppShellNavEntry[] = [{ id: 'a', label: '가' }]
    expect(withActiveNavGroupOpen(flat, [], 'a')).toEqual([])
  })
})
