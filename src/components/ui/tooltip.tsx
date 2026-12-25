import * as React from 'react'
import * as TooltipPrimitive from '@radix-ui/react-tooltip'
import { cn } from '@/lib/utils'

const TooltipProvider = TooltipPrimitive.Provider

/*
 * Radix 기본값은 트리거를 클릭하면 오히려 닫힌다 — pointerdown을
 * '상호작용 시작'으로 보고 열려 있던 말풍선을 지운다. 이 프로젝트는
 * 반대를 원한다: 트리거를 클릭하면 열리고, 바깥을 클릭해야 닫힌다.
 * 그래서 open을 이 컴포넌트가 직접 들고 있다가(Radix가 보내는 모든
 * onOpenChange 신호는 그대로 반영한다 — 호버·포커스·Escape·바깥 클릭은
 * 손대지 않는다) 트리거의 click에서만 강제로 연다. pointerdown이
 * click보다 먼저 오므로, Radix의 닫힘 처리가 지나간 뒤에 이 click이
 * 다시 연다 — 실제로 열려 있던 걸 지웠다가 같은 클릭 안에서 다시 켜는
 * 셈이라 화면엔 깜빡임 없이 그대로 열린 채로 보인다.
 */
type TooltipContextValue = {
  open: boolean
  forceOpen: () => void
  /* 꼬리를 트리거 가운데에 맞추려면 트리거 크기를 알아야 한다(TooltipContent 참고) */
  trigger: HTMLElement | null
  setTrigger: (node: HTMLElement | null) => void
}
const TooltipContext = React.createContext<TooltipContextValue | null>(null)

function Tooltip({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const isControlled = openProp !== undefined
  const open = isControlled ? openProp : uncontrolledOpen

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!isControlled) setUncontrolledOpen(next)
      onOpenChange?.(next)
    },
    [isControlled, onOpenChange],
  )

  const [trigger, setTrigger] = React.useState<HTMLElement | null>(null)

  const context = React.useMemo<TooltipContextValue>(
    () => ({ open, forceOpen: () => setOpen(true), trigger, setTrigger }),
    [open, setOpen, trigger],
  )

  return (
    <TooltipContext.Provider value={context}>
      <TooltipPrimitive.Root open={open} onOpenChange={setOpen} {...props} />
    </TooltipContext.Provider>
  )
}

function TooltipTrigger({ onClick, ref, ...props }: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  const context = React.useContext(TooltipContext)
  const setTrigger = context?.setTrigger
  const composedRef = React.useCallback(
    (node: HTMLButtonElement | null) => {
      setTrigger?.(node)
      if (typeof ref === 'function') ref(node)
      else if (ref) ref.current = node
    },
    [ref, setTrigger],
  )
  return (
    <TooltipPrimitive.Trigger
      ref={composedRef}
      onClick={(event) => {
        onClick?.(event)
        context?.forceOpen()
      }}
      {...props}
    />
  )
}

/*
 * 위치(placement)는 '어느 쪽에 뜨는가-어디에 맞추는가'를 한 이름으로 받는다.
 * 위아래에 뜨면 정렬을 left·center·right로, 좌우에 뜨면 top·center·bottom으로
 * 읽는다 — 'top-start'보다 'top-left'가 화면에서 바로 읽히기 때문이다.
 * Radix의 side·align으로 그대로 풀리므로 side·align을 직접 줘도 같다.
 * 둘 다 주면 placement가 이긴다. left·top이 start, right·bottom이 end다.
 */
const TOOLTIP_PLACEMENTS = {
  'top-left': { side: 'top', align: 'start' },
  'top-center': { side: 'top', align: 'center' },
  'top-right': { side: 'top', align: 'end' },
  'right-top': { side: 'right', align: 'start' },
  'right-center': { side: 'right', align: 'center' },
  'right-bottom': { side: 'right', align: 'end' },
  'bottom-left': { side: 'bottom', align: 'start' },
  'bottom-center': { side: 'bottom', align: 'center' },
  'bottom-right': { side: 'bottom', align: 'end' },
  'left-top': { side: 'left', align: 'start' },
  'left-center': { side: 'left', align: 'center' },
  'left-bottom': { side: 'left', align: 'end' },
} as const satisfies Record<string, { side: TooltipSide; align: TooltipAlign }>

type TooltipSide = 'top' | 'right' | 'bottom' | 'left'
type TooltipAlign = 'start' | 'center' | 'end'
type TooltipPlacement = keyof typeof TOOLTIP_PLACEMENTS

/*
 * 꼬리 크기와 자리. 꼬리 중심은 말풍선 모서리에서 16px 안쪽에 둔다 —
 * radius-md(6px) 곡선과 겹치지 않고, px-3(12px) 안쪽 글자의 시작선과도
 * 가깝다.
 */
const TAIL_WIDTH = 12
const TAIL_HEIGHT = 6
const TAIL_INSET = 16
const TAIL_ARROW_PADDING = 6

/*
 * 꼬리는 정렬과 상관없이 늘 트리거 가운데를 가리킨다(Carbon의 caret과
 * 같은 원칙). 정렬이 바꾸는 것은 꼬리가 말풍선의 어디에 붙느냐다 —
 * center는 가운데, start는 앞쪽(왼쪽·위쪽) 모서리 곁, end는 뒤쪽 모서리
 * 곁이다. Radix의 align=start는 말풍선과 트리거의 앞쪽 모서리를 맞추므로,
 * 트리거 길이의 절반에서 꼬리 중심 거리만큼을 빼서 밀면 꼬리가 정확히
 * 트리거 가운데에 온다. Floating UI는 end 정렬의 alignmentAxis 부호를
 * 스스로 뒤집으므로 start와 end에 같은 값을 준다. 트리거가 작으면 값이
 * 음수가 되어 말풍선이 트리거 바깥으로 조금 물러난다.
 */
const TOOLTIP_TAIL = {
  width: TAIL_WIDTH,
  height: TAIL_HEIGHT,
  inset: TAIL_INSET,
  alignOffset(align: TooltipAlign, triggerLength: number) {
    if (align === 'center') return 0
    return triggerLength / 2 - TAIL_INSET
  },
}

/** 열려 있는 동안만 트리거 크기를 잰다. 닫힌 말풍선 수십 개가 관찰자를 들고 있지 않게 한다 */
function useTriggerSize(trigger: HTMLElement | null, active: boolean) {
  const [size, setSize] = React.useState<{ width: number; height: number } | null>(null)
  React.useLayoutEffect(() => {
    if (!trigger || !active) return
    const measure = () => {
      const rect = trigger.getBoundingClientRect()
      setSize({ width: rect.width, height: rect.height })
    }
    measure()
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(measure)
    observer.observe(trigger)
    return () => observer.disconnect()
  }, [trigger, active])
  return size
}

/*
 * Radix Tooltip은 DismissableLayer를 쓰지만 disableOutsidePointerEvents를
 * 명시적으로 false로 둔다(react-tooltip 패키지 소스 확인). RemoveScroll·
 * FocusScope·hideOthers는 아예 쓰지 않는다 — 포커스를 빼앗으면 안 되는
 * 물건이라 설계상 비모달이다. 그래서 Select와 달리 열려 있어도 body가
 * 잠기거나 GNB·LNB가 aria-hidden되지 않는다.
 *
 * Portal은 뺄 수 없다 — 표 헤더나 잘린 글처럼 overflow가 있는 컨테이너
 * 안에서 트리거를 쓰는 것이 이 컴포넌트의 실제 용도이고(Usage의
 * '표 머리의 설명'), 이 문서 자체의 ExampleFrame도 overflow-hidden을
 * 쓴다. 기본은 document.body로 나가고, container를 주면 그 안으로 나간다
 * (문서의 위치 표본처럼 열어 둔 말풍선을 스크롤 영역 안에 붙잡아 둘 때).
 */
function TooltipContent({
  className,
  sideOffset = 6,
  placement,
  side,
  align,
  alignOffset,
  showTail = true,
  container,
  children,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content> & {
  /** 'top-center'처럼 위치와 정렬을 한 이름으로 준다. 주면 side·align보다 우선한다 */
  placement?: TooltipPlacement
  /** 트리거를 가리키는 꼬리를 보인다. 기본값 true */
  showTail?: boolean
  /** 말풍선을 붙일 요소. 기본은 document.body */
  container?: HTMLElement | null
}) {
  const context = React.useContext(TooltipContext)
  const resolved = placement ? TOOLTIP_PLACEMENTS[placement] : { side: side ?? 'top', align: align ?? 'center' }
  const triggerSize = useTriggerSize(
    context?.trigger ?? null,
    (context?.open ?? false) && showTail && resolved.align !== 'center',
  )
  const triggerLength = resolved.side === 'top' || resolved.side === 'bottom' ? triggerSize?.width : triggerSize?.height
  /*
   * 꼬리를 숨기면 가리킬 점이 없으므로 Radix 그대로 모서리끼리 맞춘다.
   * alignOffset을 직접 주면 그 값을 그대로 쓴다.
   */
  const resolvedAlignOffset =
    alignOffset ?? (showTail && triggerLength !== undefined ? TOOLTIP_TAIL.alignOffset(resolved.align, triggerLength) : 0)

  return (
    <TooltipPrimitive.Portal container={container}>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        side={resolved.side}
        align={resolved.align}
        alignOffset={resolvedAlignOffset}
        sideOffset={sideOffset}
        /*
         * 꼬리가 둥근 모서리(radius-md, 6px) 위에 얹히지 않게 한다. 꼬리 가장자리는
         * 보통 모서리에서 10px(TAIL_INSET - TAIL_WIDTH / 2)이라 여유가 있다 —
         * 이 값을 10에 딱 맞추면 소수점 오차만으로도 Radix가 꼬리를 숨긴다.
         */
        arrowPadding={TAIL_ARROW_PADDING}
        className={cn(
          /*
           * 바탕은 라이트에서 검정(foreground), 글자는 흰색(background)이다.
           * 다크에서는 두 토큰이 함께 뒤집혀 흰 바탕에 검정 글자가 된다 —
           * 어느 테마에서든 화면과 반대 명도라 표면 위에 떠 있는 것이
           * 테두리·그림자 없이도 갈린다. 테두리와 그림자를 두지 않는 이유는
           * 꼬리와의 이음새다: 테두리는 몸통과 꼬리 사이에 선을 긋고,
           * 그림자는 몸통에만 지고 꼬리에는 안 져서 경계가 드러난다.
           *
           * text-12(설명·캡션 티어)가 원래 값이었으나 실측 결과 너무 작다는
           * 피드백을 받아 text-14로 올렸다 — 이 스케일에서 text-14의
           * 공식 역할은 "조밀 모드 전용(표 셀 등)"이라 말풍선 안 텍스트가
           * 그 역할과 완전히 맞진 않지만, 사용자가 짧게 읽고 넘어가는
           * 텍스트의 최소 크기를 12px 아래로 두지 않기로 한 결정에 따른
           * 예외다. text-11(11px)을 쓰는 다른 컴포넌트 114곳은 이 결정과
           * 별개로 남아 있다 — 그쪽은 아직 검토 전이다.
           */
          'bg-foreground text-background z-popover w-fit max-w-64 text-balance rounded-md px-3 py-1.5 text-body-3-regular',
          className,
        )}
        {...props}
      >
        {children}
        {showTail && (
          <TooltipPrimitive.Arrow asChild width={TAIL_WIDTH} height={TAIL_HEIGHT}>
            {/*
             * 몸통과 같은 채움(fill-foreground)이고, 밑변 위로 1px을 더 칠해
             * 몸통 안으로 겹친다. 꼬리 상자는 몸통 바로 바깥에서 시작하므로
             * 소수점 좌표에서 안티앨리어싱이 두 면 사이에 머리카락 같은 틈을
             * 남길 수 있는데, 겹친 1px이 그 틈을 같은 색으로 덮는다. 겹침은
             * 불투명한 같은 색이라 보이지 않는다. Radix는 꼬리를 쪽마다
             * 회전시키지만 밑변은 늘 몸통을 향하므로 한 모양으로 네 방향을
             * 모두 덮는다.
             */}
            <svg
              viewBox={`0 0 ${TAIL_WIDTH} ${TAIL_HEIGHT}`}
              preserveAspectRatio="none"
              className="fill-foreground block overflow-visible"
              aria-hidden
            >
              <path d="M0 -1H12V0L7.4 4.6Q6 6 4.6 4.6L0 0Z" />
            </svg>
          </TooltipPrimitive.Arrow>
        )}
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider, TOOLTIP_PLACEMENTS, TOOLTIP_TAIL }
export type { TooltipPlacement }
