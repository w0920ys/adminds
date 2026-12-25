import * as React from 'react'
import { cva } from 'class-variance-authority'
import { Check, X } from 'lucide-react'
import { cn } from '@/lib/utils'

type StepsOrientation = 'horizontal' | 'vertical'
type StepsSize = 'sm' | 'default' | 'lg'
type StepState = 'pending' | 'current' | 'complete' | 'error'

/*
 * orientation과 size는 Steps가 정하고 Step·StepIndicator·StepLabel·StepDescription이
 * Context로 읽는다 — EmptyState의 variant·size가 EmptyStateIcon으로 내려가는
 * 것과 같은 구조다. 각 부위가 자기 orientation을 스스로 읽어 자리를 잡으므로
 * Step은 children의 타입을 들여다보지 않는다 — Steps가 자식 수를 세지 않는
 * 것과 같은 이유로, Step도 자식의 종류를 몰라야 한다.
 *
 * state는 Step 하나의 상태라서 Steps가 계산하지 않는다 — 현재 단계
 * 번호로 자식들의 상태를 계산하면 error를 표현할 자리가 없어진다. 각
 * Step이 자기 state를 직접 받고, 그 값만 StepIndicator에게 Context로
 * 내려준다.
 */
const StepsContext = React.createContext<{ orientation: StepsOrientation; size: StepsSize }>({
  orientation: 'horizontal',
  size: 'default',
})
const StepStateContext = React.createContext<StepState>('pending')

const stepsVariants = cva('flex', {
  variants: {
    orientation: {
      horizontal: 'flex-row',
      vertical: 'flex-col',
    },
  },
  defaultVariants: { orientation: 'horizontal' },
})

type StepsProps = React.ComponentProps<'ol'> & {
  orientation?: StepsOrientation
  size?: StepsSize
}

function Steps({ className, orientation = 'horizontal', size = 'default', ...props }: StepsProps) {
  return (
    <StepsContext.Provider value={{ orientation, size }}>
      <ol
        data-slot="steps"
        data-size={size}
        className={cn(stepsVariants({ orientation, className }))}
        {...props}
      />
    </StepsContext.Provider>
  )
}

/*
 * size는 원 한 변을 축으로 나머지를 함께 줄이고 늘린다 — 원 안의 숫자와
 * 아이콘, 라벨과 설명의 글자, 원과 글자 사이, 세로 방향의 단계 사이,
 * 그리고 커넥터의 자리와 굵기까지. default는 size가 생기기 전의 값
 * 그대로다.
 *
 * 커넥터는 원의 가운데를 지나야 하므로 자리(top·left)가 원 한 변의
 * 절반이고, 세로에서는 원 바로 아래(원 한 변)에서 시작한다. 1px 선은
 * 그 자리에 그대로 두고, 2px로 굵어지는 lg만 반만큼 되돌려(translate)
 * 선의 가운데를 원의 가운데에 맞춘다. sm은 default와 같은 1px이다 —
 * border 한 줄보다 가늘어질 수는 없다.
 *
 * 세로에서 라벨은 첫 줄 칸의 위에 붙는다. sm은 라벨 줄 높이(text-14)가
 * 원 한 변과 같아 그대로 맞고, lg는 원이 라벨 줄보다 한참 커서 라벨이
 * 원 위쪽에 떠 보이므로 원의 가운데 높이로 내린다(self-center).
 */
const stepSizes = {
  sm: {
    indicator: 'size-6 text-caption-1-regular [&>svg]:size-3.5',
    label: 'text-label-2-medium',
    labelVertical: '',
    description: 'text-caption-1-regular',
    horizontal: 'gap-1',
    vertical: 'gap-x-2 gap-y-0 pb-6',
    connectorHorizontal: 'top-3 h-px',
    connectorVertical: 'top-6 left-3 w-px',
  },
  default: {
    indicator: 'size-8 text-label-1-medium [&>svg]:size-4',
    label: 'text-label-1-medium',
    labelVertical: '',
    description: 'text-caption-1-regular',
    horizontal: 'gap-1.5',
    vertical: 'gap-x-3 gap-y-0.5 pb-8',
    connectorHorizontal: 'top-4 h-px',
    connectorVertical: 'top-8 left-4 w-px',
  },
  lg: {
    indicator: 'size-10 text-heading-2-semibold [&>svg]:size-5',
    label: 'text-heading-2-semibold',
    labelVertical: 'self-center',
    description: 'text-body-3-regular',
    horizontal: 'gap-2',
    vertical: 'gap-x-4 gap-y-1 pb-10',
    connectorHorizontal: 'top-5 h-0.5 -translate-y-1/2',
    connectorVertical: 'top-10 left-5 w-0.5 -translate-x-1/2',
  },
} satisfies Record<StepsSize, Record<string, string>>

/*
 * 네 상태 모두 배경을 불투명하게 채운다 — pending도 bg-background를
 * 깔아 둔다. 그래야 Connector가 원 뒤로 지나가도 원이 선을 가린다.
 *
 * error는 Button의 destructive와 같은 자리다 — 칩처럼 옅게 탄 배경이
 * 아니라 Button처럼 불투명하게 채운 원이라, Badge·Alert의 /15 tint +
 * *-on-tint 패턴이 아니라 Button의 dark:bg-destructive/60 + text-white
 * 패턴을 그대로 따른다. dark의 --destructive(0.704)는 --destructive-foreground
 * (0.985)와 짝지으면 2.77:1로 3:1 아이콘 최저선에도 못 미친다 — /60으로
 * 배경 위에 얹어 어둡게 하고 text-white로 짝짓는다.
 */
const stepIndicatorVariants = cva(
  'bg-background relative z-10 flex shrink-0 items-center justify-center rounded-full',
  {
    variants: {
      state: {
        pending: 'border text-muted-foreground',
        current: 'bg-primary text-primary-foreground border-transparent',
        complete: 'bg-primary text-primary-foreground border-transparent',
        error: 'bg-destructive text-white border-transparent dark:bg-destructive/60',
      },
    },
    defaultVariants: { state: 'pending' },
  },
)

/*
 * 숫자는 호출하는 쪽이 children으로 넣는다. complete·error는 그
 * children을 각각 Check·X 아이콘으로 대신한다 — 상태가 바뀌면 숫자
 * 대신 아이콘이 나타난다.
 *
 * 세로 방향에서는 커넥터가 지나가는 첫 칸(auto 폭)을 차지한다 — Step이
 * grid로 자리를 나누고, 각 부위가 orientation을 읽어 자기 자리를 스스로
 * 맡는다.
 */
function StepIndicator({ className, children, ...props }: React.ComponentProps<'span'>) {
  const state = React.useContext(StepStateContext)
  const { orientation, size } = React.useContext(StepsContext)
  return (
    <span
      data-slot="step-indicator"
      className={cn(
        stepIndicatorVariants({ state }),
        stepSizes[size].indicator,
        orientation === 'vertical' && 'col-start-1 row-start-1',
        className,
      )}
      {...props}
    >
      {state === 'complete' && <Check aria-hidden />}
      {state === 'error' && <X aria-hidden />}
      {state !== 'complete' && state !== 'error' && children}
    </span>
  )
}

function StepLabel({ className, ...props }: React.ComponentProps<'p'>) {
  const { orientation, size } = React.useContext(StepsContext)
  return (
    <p
      data-slot="step-label"
      className={cn(
        stepSizes[size].label,
        orientation === 'vertical' && cn('col-start-2 row-start-1', stepSizes[size].labelVertical),
        className,
      )}
      {...props}
    />
  )
}

function StepDescription({ className, ...props }: React.ComponentProps<'p'>) {
  const { orientation, size } = React.useContext(StepsContext)
  return (
    <p
      data-slot="step-description"
      className={cn(
        'text-muted-foreground',
        stepSizes[size].description,
        orientation === 'vertical' && 'col-start-2 row-start-2',
        className,
      )}
      {...props}
    />
  )
}

type StepProps = React.ComponentProps<'li'> & {
  state?: StepState
  /*
   * Connector(span)는 Step 안에 있어 소비자가 직접 닿을 수 없다. 임의의
   * 속성을 그대로 전달하는 통로만 열어 둔다 — TabsTrigger의
   * indicatorProps와 같은 자리다.
   */
  connectorProps?: React.ComponentProps<'span'> & { [dataAttr: `data-${string}`]: string }
}

/*
 * 마지막 단계 뒤에는 선이 없다. Steps가 자식 수를 세어 마지막을 판단하지
 * 않는다 — Step 자신이 :last-child일 때만 커넥터를 감추는 CSS(last:)만으로
 * 처리한다. 그래서 Step 하나는 자기가 몇 번째인지, 전체가 몇 개인지 몰라도
 * 된다.
 *
 * children을 들여다보지 않는다. 가로는 flex-col로 순서대로 쌓기만 하면
 * Indicator·Label·Description이 이미 원하는 모양(위→아래)이 되고,
 * 세로는 grid grid-cols-[auto_1fr]로 칸만 나눠 두면 각 부위가 스스로
 * (StepIndicator·StepLabel·StepDescription의 orientation 분기) 자기
 * 칸을 찾아간다 — Step은 children이 몇 개인지, 무슨 타입인지 몰라도 된다.
 */
function Step({ className, state = 'pending', children, connectorProps, ...props }: StepProps) {
  const { orientation, size } = React.useContext(StepsContext)

  return (
    <StepStateContext.Provider value={state}>
      <li
        data-slot="step"
        data-state={state}
        aria-current={state === 'current' ? 'step' : undefined}
        className={cn(
          /*
           * isolate가 없으면 relative만으로는 새 stacking context가 열리지
           * 않는다 — 그러면 아래 Connector의 -z-10과 Indicator의 z-10이
           * 이 Step 안에서만 비교되지 않고, 가장 가까운 stacking context
           * (보통 페이지 루트)를 기준으로 비교된다. Connector의 -10은
           * 페이지의 불투명한 배경보다도 뒤로 밀려 완전히 가려지고 선이
           * 통째로 안 보였다 — isolate로 Step 하나가 자기 stacking
           * context를 열어야 Connector·Indicator의 z-index가 이 Step
           * 안에서만 겨루고, 그 결과가 밖으로 새지 않는다.
           */
          'group/step relative isolate',
          orientation === 'horizontal'
            ? cn('flex min-w-0 flex-1 flex-col items-center text-center', stepSizes[size].horizontal)
            : cn('grid grid-cols-[auto_1fr] items-start last:pb-0', stepSizes[size].vertical),
          className,
        )}
        {...props}
      >
        {children}
        <span
          data-slot="steps-connector"
          aria-hidden
          {...connectorProps}
          className={cn(
            'bg-border absolute -z-10 group-last/step:hidden',
            orientation === 'horizontal'
              ? cn('left-1/2 w-full', stepSizes[size].connectorHorizontal)
              : cn('bottom-0', stepSizes[size].connectorVertical),
            connectorProps?.className,
          )}
        />
      </li>
    </StepStateContext.Provider>
  )
}

export { Steps, Step, StepIndicator, StepLabel, StepDescription }
export type { StepsOrientation, StepsSize, StepState }
