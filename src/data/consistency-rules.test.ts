import { describe, expect, it } from 'vitest'
import { patterns } from '@/data/patterns'
import { components } from '@/data/registry'

/**
 * 쏠북 admin 화면 일관성 점검(14차례)에서 더한 규칙 문장. 화면끼리 같은 역할을 같게 엮는
 * 기준이라, 문서에서 빠지면 화면이 다시 제각각이 된다.
 */
const guidelineIds = (list: { guidelines: { id: string }[] } | undefined) => list?.guidelines.map((item) => item.id) ?? []

describe('화면 일관성 규칙', () => {
  it('List 패턴이 표 위 줄과 조회 조건 묶음 규칙을 갖는다', () => {
    const list = patterns.find((pattern) => pattern.id === 'list')
    expect(guidelineIds(list)).toEqual(expect.arrayContaining(['count-line-above-table', 'query-panel-layout', 'single-primary-action']))
    expect(list?.structure.map((slot) => slot.slot)).toContain('표 위 줄')
  })

  it('List 패턴이 거르기는 조회 조건 묶음 하나로, 정렬은 표 머리로 한다고 적는다', () => {
    const panel = patterns.find((pattern) => pattern.id === 'list')?.guidelines.find((item) => item.id === 'query-panel-layout')
    expect(panel?.body).toContain('거르기는 이 묶음 하나로 해요')
    expect(panel?.body).toContain('정렬은 Data Table 머리로 해요')
  })

  it('Alert Dialog, Badge, Toast가 이름, 색, 문구 규칙을 갖는다', () => {
    const byId = (id: string) => components.find((component) => component.id === id)
    expect(guidelineIds(byId('alert-dialog'))).toContain('action-matches-trigger')
    expect(guidelineIds(byId('badge'))).toContain('status-color')
    expect(guidelineIds(byId('toast'))).toContain('same-words')
  })
})
