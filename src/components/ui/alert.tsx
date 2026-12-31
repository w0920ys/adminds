import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/*
 * 아이콘은 CSS로 색만 물려받는다. 어떤 아이콘을 넣을지는 문서 페이지가 정하고,
 * 이 컴포넌트는 variant에 맞는 색만 아이콘 칸(alert-main 바로 아래 svg)으로 물려준다 — Button이 svg에
 * 크기를 물려주는 것과 같은 방식이라 이 시스템에서 새 규칙이 아니다.
 *
 * lucide 아이콘은 획(stroke)만 있고 채움(fill)이 없는 선 아이콘이라, 옅게
 * 탄 배경(bg 계열 10% 탄색) 위에서는 가는 선 하나로만 존재해 존재감이 약했다.
 * svg에 fill=currentColor를 그냥 주면 "채워지긴" 하지만 세모(경고)·원
 * (안내) 같은 바깥 도형의 닫힌 path만 통째로 칠해질 뿐, 느낌표·체크
 * 표시처럼 안쪽에 획으로만 그려진 기호는 바탕과 같은 색이 되어 오히려
 * 사라진다(실측: TriangleAlert의 느낌표, Info의 점이 통째로 안 보였다).
 * 그래서 진짜 채움은 아이콘 자신이 아니라 아이콘을 담는 자리에 준다 —
 * Button의 solid variant와 같은 짝(bg-info + text-info-foreground 등)으로
 * 작은 배지를 만들고, 아이콘 선 자체는 그 배지 위에서 그대로 흰/검
 * 대비를 받는다. warning만 text-warning-foreground가 검정이다 —
 * --warning 자체가 밝은 색이라 흰 글자를 얹으면 Button에조차 없는 조합을
 * 새로 만드는 셈이라, 이미 검증된 --warning-foreground(검정)를 그대로
 * 물려쓴다. size-2.5(10px) 아이콘은 실측해보니 Title보다 눈에 띄게 작아
 * 보였다 — size-4(16px) + p-1(4px) + box-content로 바깥 눈금을 24px로 키워
 * Title 줄과 시각적 무게가 비슷해지게 했다.
 *
 * 글자는 text-body-3-regular(14px)이고 제목은 text-body-3-semibold다. Alert는
 * 대개 표와 조회 조건(14px) 위에 놓이는데 16px이면 안내가 주변보다 한 단계 커
 * 화면 흐름에서 튀었다. 엑스퍼트 정산 관리 화면이 설명 글자를 14px로 덮어 쓰던
 * 것을 여기서 정한다.
 */
const alertVariants = cva(
  'relative flex w-full flex-wrap items-start gap-x-3 gap-y-2 rounded-md border p-4 text-body-3-regular [&_[data-slot=alert-main]>svg]:box-content [&_[data-slot=alert-main]>svg]:size-4 [&_[data-slot=alert-main]>svg]:shrink-0 [&_[data-slot=alert-main]>svg]:rounded-md [&_[data-slot=alert-main]>svg]:p-1',
  {
    variants: {
      variant: {
        info: 'border-info/30 bg-info/10 [&_[data-slot=alert-main]>svg]:bg-info [&_[data-slot=alert-main]>svg]:text-info-foreground',
        success: 'border-success/30 bg-success/10 [&_[data-slot=alert-main]>svg]:bg-success [&_[data-slot=alert-main]>svg]:text-success-foreground',
        warning: 'border-warning/30 bg-warning/10 [&_[data-slot=alert-main]>svg]:bg-warning [&_[data-slot=alert-main]>svg]:text-warning-foreground',
        destructive:
          'border-destructive/30 bg-destructive/10 [&_[data-slot=alert-main]>svg]:bg-destructive dark:[&_[data-slot=alert-main]>svg]:bg-destructive/60 [&_[data-slot=alert-main]>svg]:text-destructive-foreground',
      },
    },
    defaultVariants: { variant: 'info' },
  },
)

/*
 * role="alert"는 aria-live="assertive"를 뜻한다 — 마운트되는 순간 스크린
 * 리더가 하던 일을 끊고 읽는다. Alert 대부분은 화면에 계속 머무르는
 * 정적인 배너(권한 안내, 점검 공지)이고 그런 곳에는 실시간 알림이 전혀
 * 어울리지 않는다. 그래서 기본값은 role을 아예 두지 않는 'off'다.
 * 저장 완료처럼 사용자의 행동 직후에 결과를 즉시 알려야 하는 예외적인
 * 경우에만 호출한 쪽이 'assertive'(role="alert")나 'polite'(role="status")를
 * 골라 켠다.
 */
type AlertLive = 'assertive' | 'polite' | 'off'

const ALERT_LIVE_ROLE: Record<AlertLive, React.AriaRole | undefined> = {
  assertive: 'alert',
  polite: 'status',
  off: undefined,
}

/*
 * Alert가 자리를 스스로 짠다. 첫 아이콘은 왼쪽에 두고, AlertAction은 오른쪽 끝에
 * 두고, 나머지(Title, Description, 그 밖의 내용)는 가운데 내용 칸에 세로로 쌓는다.
 * 예전에는 아이콘, Title, Description이 Alert 바로 아래 형제로 나란히 서서, 부르는
 * 쪽이 Title과 Description을 div로 감싸야 세로로 쌓였다. 감싸는 것을 잊으면 제목
 * 옆에 설명이 이어 붙었다(쏠북 admin 2차 점검).
 *
 * 아이콘은 첫 자식이 svg이거나, 문자열 태그가 아닌 컴포넌트(lucide 아이콘)이면서
 * Alert 부품이 아닐 때로 본다. 이미 div로 감싸 둔 호출은 그 div가 내용 칸 안에
 * 그대로 들어가 모양이 같다.
 *
 * 내용 칸의 py-0.5는 24px 아이콘 칸과 20px 제목 줄의 가운데를 맞춘다. 아이콘과 내용
 * 칸은 한 묶음(alert-main)이라 서로 떨어지지 않고, 칸이 좁으면 flex-wrap으로
 * AlertAction만 내용 아래 줄 오른쪽으로 내려간다. 묶음의 basis-60(240px)이 그 기준이다.
 */
function isAlertIcon(node: React.ReactNode): boolean {
  if (!React.isValidElement(node)) return false
  if (node.type === 'svg') return true
  return typeof node.type !== 'string' && node.type !== AlertTitle && node.type !== AlertDescription && node.type !== AlertAction
}

function Alert({
  className,
  variant,
  live = 'off',
  children,
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof alertVariants> & { live?: AlertLive }) {
  const parts = React.Children.toArray(children)
  const icon = parts.length > 0 && isAlertIcon(parts[0]) ? parts[0] : null
  const rest = icon ? parts.slice(1) : parts
  const actions = rest.filter((node) => React.isValidElement(node) && node.type === AlertAction)
  const content = rest.filter((node) => !(React.isValidElement(node) && node.type === AlertAction))

  return (
    <div
      role={ALERT_LIVE_ROLE[live]}
      data-slot="alert"
      className={cn(alertVariants({ variant, className }))}
      {...props}
    >
      <div data-slot="alert-main" className="flex min-w-0 grow basis-60 items-start gap-3">
        {icon}
        <div data-slot="alert-content" className="flex min-w-0 flex-1 flex-col gap-1 py-0.5">
          {content}
        </div>
      </div>
      {actions}
    </div>
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<'p'>) {
  return <p data-slot="alert-title" className={cn('text-body-3-semibold', className)} {...props} />
}

/*
 * 설명 칸은 div다. 문단 하나뿐 아니라 번호 목록이나 점 목록도 담는다(p 안에는 목록을
 * 둘 수 없다). 목록은 따로 꾸미지 않아도 번호와 점이 서고, 줄 사이는 14px 글자에 맞춰
 * 2px만 둔다.
 */
function AlertDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        'text-muted-foreground',
        '[&_ol]:list-decimal [&_ul]:list-disc [&_:is(ol,ul)]:flex [&_:is(ol,ul)]:flex-col [&_:is(ol,ul)]:gap-0.5 [&_:is(ol,ul)]:pl-5',
        className,
      )}
      {...props}
    />
  )
}

/*
 * 오른쪽 끝 자리. 바로 할 수 있는 동작 버튼이나 닫기 버튼을 둔다. Alert 안 어디에
 * 적든 내용 칸 뒤 오른쪽 끝으로 간다. 동작이 둘 이상이면 한 AlertAction 안에 나란히 둔다.
 */
function AlertAction({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="alert-action" className={cn('ml-auto flex shrink-0 items-center gap-2 self-center', className)} {...props} />
}

export { Alert, AlertTitle, AlertDescription, AlertAction, alertVariants }
