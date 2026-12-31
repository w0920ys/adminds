import { Check, X } from 'lucide-react'
import { Link } from 'react-router'
import { Card } from '@/components/ui/card'
import { getComponent, type RelatedComponent } from '@/data/registry'
import { LinkedText } from '@/components/docs/LinkedText'

/*
 * 컴포넌트 문서의 고정 절 셋(When to use, Accessibility, Related)을 그리는 부품.
 * 내용은 registry.ts의 whenToUse, whenNotToUse, accessibility, related에서 온다.
 * 문서마다 같은 자리, 같은 모양으로 서서 어느 문서에서나 같은 곳을 보면 된다.
 */

/** 쓰는 때와 쓰지 않는 때를 나란히 둔다. DoDont와 같은 모양이지만 규칙이 아니라 고르는 기준이다 */
export function WhenToUse({ use, avoid }: { use: string[]; avoid: string[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Card variant="surface" className="gap-0 p-4 md:p-5">
        {/* success-on-tint를 쓴다. 원래 success 색은 흰 바탕에서도 4.5:1에 못 미친다 */}
        <p className="text-success-on-tint mb-3 flex items-center gap-1.5 text-caption-1-semibold">
          <Check size={13} aria-hidden /> 쓰는 때
        </p>
        <ul className="flex flex-col gap-2">
          {use.map((line) => (
            <li key={line} className="text-body-2-regular">
              <LinkedText text={line} />
            </li>
          ))}
        </ul>
      </Card>
      <Card variant="surface" className="gap-0 p-4 md:p-5">
        <p className="text-destructive mb-3 flex items-center gap-1.5 text-caption-1-semibold">
          <X size={13} aria-hidden /> 쓰지 않는 때
        </p>
        <ul className="flex flex-col gap-2">
          {avoid.map((line) => (
            <li key={line} className="text-body-2-regular">
              <LinkedText text={line} />
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}

/** 접근성 사실. 소스의 role, aria 속성과 기존 문서 글에서 옮긴 것만 적는다 */
export function AccessibilityList({ items }: { items: string[] }) {
  return (
    <ul className="text-muted-foreground flex max-w-2xl list-disc flex-col gap-2 pl-5 text-body-2-regular">
      {items.map((line) => (
        <li key={line}>
          <LinkedText text={line} />
        </li>
      ))}
    </ul>
  )
}

/** 관련 컴포넌트. 이름은 그 문서로 가는 링크이고, 곁에 어떤 때 그리로 가는지 적는다 */
export function RelatedList({ items }: { items: RelatedComponent[] }) {
  return (
    <Card variant="surface" className="gap-0 divide-y overflow-hidden py-0">
      {items.map((item) => {
        const meta = getComponent(item.id)
        return (
          <Link
            key={item.id}
            to={`/components/${item.id}`}
            className="hover:bg-accent/50 flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:items-baseline sm:gap-4"
          >
            <span className="text-label-1-medium sm:w-40 sm:shrink-0">{meta?.name ?? item.id}</span>
            <span className="text-muted-foreground text-body-3-regular">{item.why}</span>
          </Link>
        )
      })}
    </Card>
  )
}
