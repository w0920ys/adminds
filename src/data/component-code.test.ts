import { describe, expect, it } from 'vitest'
import { componentApi } from '@/data/component-api'
import { getComponentCode, playgroundCode } from '@/data/component-code'
import { componentUsage } from '@/data/component-usage'
import { components, getComponent } from '@/data/registry'

/**
 * 모든 컴포넌트 문서의 Web 탭이 빈 절 없이 서는지 지킨다. import 줄과 props는
 * scripts/generate-component-api.ts가 소스에서 구운 component-api.ts에서 오고,
 * 사용 예는 component-usage.ts에 손으로 쓴다. 컴포넌트를 더하고 둘 중 하나를
 * 잊으면 여기서 걸린다.
 */
describe('컴포넌트 문서의 Code 절', () => {
  it('모든 컴포넌트가 import, 사용 예, props를 갖는다', () => {
    const missing = components
      .filter((meta) => {
        const code = getComponentCode(meta)
        return !code || !code.import || !code.usage || code.props.length === 0
      })
      .map((meta) => meta.id)
    expect(missing).toEqual([])
  })

  it('손으로 쓴 code가 없는 컴포넌트는 모두 사용 예와 구운 API를 갖는다', () => {
    const withoutUsage = components.filter((meta) => !meta.code && !componentUsage[meta.id]).map((meta) => meta.id)
    const withoutApi = components.filter((meta) => !componentApi[meta.id]).map((meta) => meta.id)
    expect(withoutUsage, '사용 예가 없다 — component-usage.ts').toEqual([])
    expect(withoutApi, '구운 API가 없다 — npm run generate:component-api').toEqual([])
  })

  it('사용 예가 없는 컴포넌트를 가리키지 않는다', () => {
    const ids = new Set(components.map((meta) => meta.id))
    expect(Object.keys(componentUsage).filter((id) => !ids.has(id))).toEqual([])
  })

  it('사용 예가 빌려 쓰는 컴포넌트의 import를 더한다', () => {
    const code = getComponentCode(getComponent('dialog')!)!
    expect(code.import).toContain("import { Button } from '@/components/ui/button'")
  })

  it('props 설명이 비어 있지 않다', () => {
    const empty = components.flatMap((meta) =>
      (getComponentCode(meta)?.props ?? []).filter((prop) => !prop.description).map((prop) => `${meta.id}.${prop.name}`),
    )
    expect(empty).toEqual([])
  })
})

describe('playgroundCode', () => {
  it('고른 옵션을 그 prop을 가진 부품의 태그에 넣는다', () => {
    const select = getComponent('select')!
    expect(playgroundCode(select, { size: 'sm' })).toContain('<SelectTrigger size="sm" aria-label="상태">')
  })

  it('기본값을 고르면 사용 예에 있던 속성을 지운다', () => {
    const badge = getComponent('badge')!
    expect(playgroundCode(badge, { variant: 'neutral' })).toBe('<Badge>활성</Badge>')
  })

  it("속성 값 안의 '=>'를 태그 끝으로 읽지 않는다", () => {
    const calendar = getComponent('calendar')!
    expect(playgroundCode(calendar, { size: 'sm' })).toBe(
      '<Calendar size="sm" mode="single" onSelect={(date) => console.log(date)} />',
    )
  })

  it('prop이 아닌 옵션은 코드에 넣지 않는다', () => {
    const badge = getComponent('badge')!
    expect(playgroundCode(badge, { layout: 'with-dot' })).toBe(componentUsage.badge)
  })
})
