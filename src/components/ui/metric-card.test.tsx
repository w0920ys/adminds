import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { MetricCard } from '@/components/ui/metric-card'
import { componentApi } from '@/data/component-api'
import { components } from '@/data/registry'

/**
 * MetricCard는 canvas 바탕 위에 놓이는 것이 기본이라 기본 모양이 Card surface다.
 * 흰 면 위에서는 outlined를 직접 넘긴다. 기본값, 문서의 기본 표시, API 표의 기본값이
 * 한 값을 가리키는지 함께 본다.
 */
function cardVariant(markup: string): string | undefined {
  return markup.match(/data-slot="card"[^>]*data-variant="([^"]+)"|data-variant="([^"]+)"[^>]*data-slot="card"/)?.slice(1).find(Boolean)
}

describe('MetricCard 기본 모양', () => {
  it('variant를 주지 않으면 Card surface로 그린다', () => {
    expect(cardVariant(renderToStaticMarkup(<MetricCard label="이번 달 매출" value="1,280만원" />))).toBe('surface')
  })

  it('흰 면 위에서는 outlined를 넘기면 지금처럼 테두리 있는 Card가 된다', () => {
    expect(cardVariant(renderToStaticMarkup(<MetricCard variant="outlined" label="이번 달 매출" value="1,280만원" />))).toBe(
      'outlined',
    )
  })

  it('증감은 자리가 모자라면 값 아래 줄로 내려갈 수 있다', () => {
    const markup = renderToStaticMarkup(<MetricCard label="이번 달 매출" value="1,240만원" deltaPct={8.2} />)
    expect(markup).toMatch(/class="[^"]*flex-wrap[^"]*"[^>]*>\s*<span class="[^"]*text-display-2-semibold/)
  })

  it('문서의 Variant 기본 표시와 API 표의 기본값이 surface다', () => {
    const variant = components.find((component) => component.id === 'metric-card')?.properties?.find((property) => property.name === 'variant')
    expect(variant?.options[0]).toMatchObject({ value: 'surface' })
    expect(variant?.options[0].note).toMatch(/^기본/)
    expect(variant?.options.filter((option) => option.note?.startsWith('기본'))).toHaveLength(1)
    expect(componentApi['metric-card'].defaults.MetricCard?.variant).toBe("'surface'")
  })
})
