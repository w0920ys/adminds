import { describe, expect, it } from 'vitest'
import { TOOLTIP_PLACEMENTS, TOOLTIP_TAIL } from '@/components/ui/tooltip'

describe('TOOLTIP_PLACEMENTS', () => {
  it('네 위치마다 세 정렬, 모두 열두 가지다', () => {
    expect(Object.keys(TOOLTIP_PLACEMENTS)).toHaveLength(12)
  })

  it('위아래 위치는 left·center·right로, 좌우 위치는 top·center·bottom으로 읽는다', () => {
    expect(TOOLTIP_PLACEMENTS['top-left']).toEqual({ side: 'top', align: 'start' })
    expect(TOOLTIP_PLACEMENTS['top-center']).toEqual({ side: 'top', align: 'center' })
    expect(TOOLTIP_PLACEMENTS['bottom-right']).toEqual({ side: 'bottom', align: 'end' })
    expect(TOOLTIP_PLACEMENTS['left-top']).toEqual({ side: 'left', align: 'start' })
    expect(TOOLTIP_PLACEMENTS['left-center']).toEqual({ side: 'left', align: 'center' })
    expect(TOOLTIP_PLACEMENTS['right-bottom']).toEqual({ side: 'right', align: 'end' })
  })
})

describe('TOOLTIP_TAIL.alignOffset', () => {
  it('가운데 정렬은 밀지 않는다', () => {
    expect(TOOLTIP_TAIL.alignOffset('center', 120)).toBe(0)
  })

  it('앞쪽·뒤쪽 정렬은 꼬리가 트리거 가운데에 오도록 민다', () => {
    // 트리거 폭 120의 가운데(60)에서 꼬리 중심까지의 거리(16)를 뺀 만큼 민다
    expect(TOOLTIP_TAIL.alignOffset('start', 120)).toBe(44)
    expect(TOOLTIP_TAIL.alignOffset('end', 120)).toBe(44)
  })

  it('트리거가 작으면 말풍선이 트리거 바깥으로 물러난다', () => {
    expect(TOOLTIP_TAIL.alignOffset('start', 24)).toBe(-4)
  })
})
