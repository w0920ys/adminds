import { Info } from 'lucide-react'
import type { ComponentProps } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { TrendBadge } from '@/components/ui/trend-badge'

/*
 * KPI 타일. 어느 관리자 대시보드에나 있는 "라벨 + 큰 숫자 + 증감" 조합을
 * Card 위에 고정 배치한 것 — Card 자체는 범용이라 이 조합을 반복해서
 * 손으로 짜지 않도록 별도 컴포넌트로 승격했다.
 *
 * value는 이미 포맷된 문자열을 받는다 — 단위(₩, %, 만 단위 축약 등)는
 * 서비스마다 다른 포맷 규칙이라 이 컴포넌트가 알 필요가 없다(소비자의
 * format 유틸이 책임진다).
 *
 * hint(Info 아이콘)가 있으면 호출부가 트리를 TooltipProvider로 감싸야
 * 한다 — 안 감싸면 Tooltip이 런타임 에러를 던진다. 이 저장소는
 * AppShell이 최상단에서 감싸므로 문서·실제 화면 모두 안전하다.
 *
 * variant는 그대로 Card에 넘긴다. 기본은 surface다. KPI 타일은 대개 App Shell
 * 본문의 canvas 바탕 위에 바로 놓이고, 그 자리의 다른 구획(필터 줄, 처리 띠)과
 * 같이 테두리 없는 흰 면이어야 한다(Card의 배경 층 규칙). 흰 면이나 다른 Card
 * 안에 놓일 때는 surface가 바탕과 같은 색이 되어 사라지므로 outlined를 넘긴다.
 */
export function MetricCard({
  label,
  value,
  deltaPct,
  higherIsBetter = true,
  hint,
  variant = 'surface',
}: {
  label: string
  value: string
  deltaPct?: number
  higherIsBetter?: boolean
  hint?: string
  variant?: ComponentProps<typeof Card>['variant']
}) {
  return (
    <Card variant={variant}>
      <CardContent className="flex flex-col gap-2">
        <div className="flex items-center gap-1.5">
          <span className="text-muted-foreground text-caption-1-regular">{label}</span>
          {hint && (
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  className="text-muted-foreground/70 hover:text-foreground -m-1 p-1"
                  aria-label={`${label} 설명`}
                >
                  <Info className="size-3" />
                </button>
              </TooltipTrigger>
              <TooltipContent>{hint}</TooltipContent>
            </Tooltip>
          )}
        </div>
        {/*
         * 증감은 자리가 모자라면 값 아래 줄로 내려간다. 같은 줄에 붙들어 두면 좁은
         * 그리드 칸에서 값 옆의 증감이 타일 밖으로 밀려나 잘렸다.
         */}
        <div className="flex flex-wrap items-end justify-between gap-x-2 gap-y-1">
          {/*
           * whitespace-nowrap을 원본에 더한다 — 좁은 그리드 칸(대시보드 KPI
           * 타일을 grid-cols-2 이상으로 두는 흔한 배치)에서 줄바꿈 없는 이
           * span이 flex 폭에 눌리면 "1,204명" 같은 값이 "1,204"/"명"으로
           * 글자 중간이 아니라 숫자와 단위 사이에서 줄이 바뀌었다 — 숫자는
           * 절대 줄바꿈되면 안 된다. 폭이 정말 부족하면 줄바꿈 대신 카드
           * 밖으로 넘치는 쪽을 택한다.
           */}
          <span className="text-display-2-semibold tabular-nums whitespace-nowrap">
            {value}
          </span>
          {deltaPct != null && (
            <span className="mb-0.5 shrink-0">
              <TrendBadge deltaPct={deltaPct} higherIsBetter={higherIsBetter} />
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
