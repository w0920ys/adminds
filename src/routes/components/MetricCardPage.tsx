import type { ReactNode } from 'react'
import { ComponentPage } from '@/components/docs/ComponentPage'
import type { RenderOptions } from '@/components/docs/PropertyBlock'
import { MetricCard } from '@/components/ui/metric-card'
import { getComponent } from '@/data/registry'
import { Placeholder } from '@/routes/Placeholder'

/* surface는 canvas 바탕 위에서만 보이는 면이라 미리보기도 canvas 위에 둔다 */
function OnCanvas({ children }: { children: ReactNode }) {
  return <div className="bg-canvas rounded-lg p-4">{children}</div>
}

function render(options: RenderOptions) {
  const variant = options.variant === 'surface' ? 'surface' : 'outlined'
  const showDelta = options.delta !== 'hidden'
  const showHint = options.hint === 'shown'
  const card = (
    <MetricCard
      label="이번 달 매출"
      value="₩12,400,000"
      deltaPct={showDelta ? 8.2 : undefined}
      hint={showHint ? '이번 달 1일부터 오늘까지 누적된 결제 완료 금액이에요' : undefined}
      variant={variant}
    />
  )
  return variant === 'surface' ? <OnCanvas>{card}</OnCanvas> : card
}

function renderExample(exampleId: string): ReactNode {
  switch (exampleId) {
    case 'dashboard-grid':
      return (
        <div className="grid grid-cols-2 gap-3">
          <MetricCard label="이번 달 매출" value="₩12,400,000" deltaPct={8.2} />
          <MetricCard label="신규 가입" value="1,204명" deltaPct={-3.1} />
          <MetricCard label="전환율" value="3.8%" deltaPct={0.4} />
          <MetricCard label="이탈률" value="2.1%" deltaPct={-0.6} higherIsBetter={false} />
        </div>
      )

    case 'with-hint':
      return (
        <MetricCard
          label="활성 사용자"
          value="8,412명"
          deltaPct={5.6}
          hint="최근 7일 안에 한 번이라도 로그인한 사용자 수예요"
        />
      )

    case 'on-canvas':
      return (
        <OnCanvas>
          <div className="grid grid-cols-2 gap-3">
            <MetricCard label="정산 예정 금액" value="₩8,240,000" variant="surface" />
            <MetricCard label="정산 완료 금액" value="₩31,560,000" variant="surface" />
          </div>
        </OnCanvas>
      )

    case 'no-delta':
      return <MetricCard label="누적 가입자" value="102,304명" />

    case 'negative-value':
      return <MetricCard label="이번 달 순손실" value="-₩1,200,000" deltaPct={-18.4} higherIsBetter={false} />

    default:
      return null
  }
}

export function MetricCardPage() {
  const meta = getComponent('metric-card')
  if (!meta) return <Placeholder title="Metric Card 메타를 찾을 수 없습니다" />

  return (
    <ComponentPage
      meta={meta}
      render={render}
      preview={render({ variant: 'outlined', delta: 'shown', hint: 'hidden' })}
      renderExample={renderExample}
    />
  )
}
