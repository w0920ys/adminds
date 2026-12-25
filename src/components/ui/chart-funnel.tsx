import { useLayoutEffect, useRef, useState, type RefObject } from 'react'
import { Cell, Funnel, FunnelChart, LabelList } from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import { formatPercent } from '@/lib/format'

/*
 * shadcn 차트 갤러리에는 퍼널 유형이 없다 — 실제 서비스(momeokji-admin)가
 * 단계별 감소를 보여줄 자리가 필요해 직접 만들어 쓰던 것을 이식한다.
 * Mixpanel 류 제품 애널리틱스 퍼널과 같은 방식으로 읽는다. 핵심은 "전체
 * 대비 몇 %가 남았나"가 아니라 "바로 직전 단계에서 몇 %가 넘어왔나"다 —
 * 초반 단계는 원래 모수가 커서 %가 낮게 나오는 게 당연하고, 정작 봐야
 * 할 건 각 전환 지점에서 얼마나 새는가다. 그래서 도형 안 라벨은 직전
 * 단계 대비 전환율을 1차로 보여주고(첫 단계는 기준이라 값만), 위에
 * 처음→끝 전체 전환율을 한 줄로 따로 둔다 — Mixpanel 퍼널 패널 상단의
 * "X% 전체 전환"과 같은 자리다.
 *
 * 형제 컴포넌트(Chart Pie 등)와 같은 관례를 따른다 — 카테고리(단계)가
 * 데이터 값이라 고정된 --color-<key>를 미리 알 수 없으므로, 각 행이
 * fill(예: 'var(--color-step1)')을 직접 들고 온다. config는 그 값을
 * ChartStyle이 주입하는 데(그리고 툴팁 라벨을 찾는 데) 쓰인다.
 */
export interface ChartFunnelDatum {
  [key: string]: string | number
  fill: string
}

/*
 * 도형 안 라벨 글자색. 기본은 --background(라이트에서 흰색)이고, 그 대비가
 * 4.5:1에 못 미치는 단계 면에서만 --foreground로 바꾼다 — 순차형 팔레트의
 * 옅은 단계(라이트 seq-3 #5682bb 위 흰색은 3.96:1)가 그런 자리다. 새 색을
 * 만들지 않고 두 토큰 중에서만 고른다.
 *
 * 단계 색은 행마다 'var(--color-<키>)'로 들어와 정적으로는 밝기를 알 수 없다.
 * 차트 컨테이너 안에 잠깐 요소를 넣어 계산된 색을 읽고, 1×1 canvas에 칠해
 * sRGB 값을 얻는다(oklch 변환을 직접 하지 않는다). 테마를 바꾸면
 * <html class>가 바뀌므로 그때 다시 고른다. 계산할 수 없는 환경(테스트의
 * jsdom 등)에서는 기본값을 그대로 쓴다.
 */
const LABEL_ON_FACE = 'var(--background)'
const LABEL_ON_LIGHT_FACE = 'var(--foreground)'
const MIN_LABEL_CONTRAST = 4.5

function luminanceOf(color: string, ctx: CanvasRenderingContext2D): number | null {
  ctx.clearRect(0, 0, 1, 1)
  ctx.fillStyle = '#000000'
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data
  if (a === 0) return null
  const lin = (c: number) => {
    const v = c / 255
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

function useLabelFills(chartRef: RefObject<HTMLDivElement | null>, fills: string[]): string[] {
  const fillsKey = fills.join('|')
  const [labelFills, setLabelFills] = useState<string[]>(() => fills.map(() => LABEL_ON_FACE))

  useLayoutEffect(() => {
    const el = chartRef.current
    if (!el) return
    const faces = fillsKey.split('|')
    const pick = () => {
      const probe = document.createElement('span')
      el.appendChild(probe)
      try {
        const canvas = document.createElement('canvas')
        canvas.width = 1
        canvas.height = 1
        const ctx = canvas.getContext('2d', { willReadFrequently: true })
        if (!ctx) return
        const resolve = (color: string) => {
          probe.style.color = color
          return luminanceOf(getComputedStyle(probe).color, ctx)
        }
        const label = resolve(LABEL_ON_FACE)
        if (label == null) return
        setLabelFills(
          faces.map((face) => {
            const l = resolve(face)
            if (l == null) return LABEL_ON_FACE
            const contrast = (Math.max(l, label) + 0.05) / (Math.min(l, label) + 0.05)
            return contrast >= MIN_LABEL_CONTRAST ? LABEL_ON_FACE : LABEL_ON_LIGHT_FACE
          }),
        )
      } catch {
        // canvas를 못 쓰는 환경 — 기본 글자색을 그대로 둔다
      } finally {
        probe.remove()
      }
    }
    pick()
    const observer = new MutationObserver(pick)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [chartRef, fillsKey])

  return labelFills
}

export function ChartFunnel({
  title,
  description,
  data,
  config,
  categoryKey,
  valueKey,
  valueFormatter = (v: number) => String(v),
}: {
  title: string
  description: string
  data: ChartFunnelDatum[]
  config: ChartConfig
  categoryKey: string
  valueKey: string
  valueFormatter?: (v: number) => string
}) {
  const first = (data[0]?.[valueKey] as number) || 1
  const last = (data[data.length - 1]?.[valueKey] as number) ?? 0
  const overallPct = first ? (last / first) * 100 : 0
  const chartRef = useRef<HTMLDivElement>(null)
  const labelFills = useLabelFills(
    chartRef,
    data.map((d) => d.fill),
  )

  return (
    <Card className="w-full">
      <CardHeader className="gap-2">
        <CardTitle className="text-body-2-semibold">{title}</CardTitle>
        <CardDescription className="text-body-3-regular">{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="text-body-3-regular">
          <span className="text-muted-foreground">전체 전환율 </span>
          <span className="text-foreground text-body-3-semibold tabular-nums">{formatPercent(overallPct)}</span>
          <span className="text-muted-foreground">
            {' '}
            ({data[0]?.[categoryKey]} → {data[data.length - 1]?.[categoryKey]})
          </span>
        </div>
        <ChartContainer ref={chartRef} config={config}>
          <FunnelChart>
            {/* 여기 툴팁은 보조 정보라 기본 숫자 포맷(item.value.toLocaleString())으로
                충분하다 — 실제 수치 포맷은 도형 위 라벨(아래 LabelList content)이
                valueFormatter로 담당한다 */}
            <ChartTooltip content={<ChartTooltipContent />} />
            <Funnel dataKey={valueKey} data={data} nameKey={categoryKey} isAnimationActive={false}>
              {data.map((d) => (
                <Cell key={String(d[categoryKey])} fill={d.fill} />
              ))}
              <LabelList position="right" dataKey={categoryKey} className="fill-foreground text-caption-1-regular" />
              {/*
               * dataKey 기반 formatter는 값만 받고 인덱스를 안 줘서 "직전 단계
               * 대비"를 계산할 수 없다 — content 렌더 함수로 바꿔 index를
               * 받아 data[index-1]과 직접 비교한다.
               */}
              <LabelList
                position="center"
                dataKey={valueKey}
                content={(raw: unknown) => {
                  // recharts의 LabelList content 타입은 value를 RenderableText(문자열도
                  // 허용하는 넓은 유니온)로 잡아 여기서 다시 좁혀야 한다.
                  const props = raw as {
                    x?: number | string
                    y?: number | string
                    width?: number | string
                    height?: number | string
                    value?: unknown
                    index?: number
                  }
                  const x = Number(props.x ?? 0)
                  const y = Number(props.y ?? 0)
                  const width = Number(props.width ?? 0)
                  const h = Number(props.height ?? 0)
                  const { value, index } = props
                  if (typeof value !== 'number' || index == null) return null
                  const prev = index === 0 ? null : (data[index - 1]?.[valueKey] as number | undefined)
                  const label =
                    prev == null
                      ? valueFormatter(value)
                      : `${valueFormatter(value)} · 이전 대비 ${formatPercent(prev ? (value / prev) * 100 : 0, 0)}`
                  return (
                    <text
                      x={x + width / 2}
                      y={y + h / 2}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      style={{ fill: labelFills[index] ?? LABEL_ON_FACE }}
                      className="text-caption-1-semibold"
                    >
                      {label}
                    </text>
                  )
                }}
              />
            </Funnel>
          </FunnelChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
