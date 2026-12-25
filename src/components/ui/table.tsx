import * as React from 'react'
import { ChevronUp } from 'lucide-react'
import { cn } from '@/lib/utils'

type TableDensity = 'default' | 'compact'

/*
 * density는 표 전체가 한 값을 공유한다. 행마다 값을 다시 넘기지 않도록
 * Context로 내려보낸다 — Table이 정하고 TableRow가 읽는다.
 */
const TableDensityContext = React.createContext<TableDensity>('default')

/*
 * 열이 화면보다 넓으면 가로로 스크롤한다. overflow-x-auto를 표 자체에
 * 두어, 이 표를 담는 문서 예시 상자(overflow-hidden)에 잘리기 전에
 * 표 안에서 먼저 스크롤이 생긴다. className은 이 바깥 스크롤 그릇에
 * 적용된다 — <table>은 항상 w-full이다.
 *
 * 스크롤 그릇은 role="region"·tabIndex={0}으로 키보드 포커스를 받는다
 * (WCAG 2.1.1) — sticky 첫 열은 가로 스크롤 자체를 대신하지 않는다.
 * 포인터가 없으면 이 칸으로 Tab이 와서 방향키로 훑을 수 있어야 한다.
 * label은 필수다 — region에는 이름이 있어야 하는데 이 컴포넌트는 표
 * 안의 내용을 모르므로 호출한 쪽이 채워야 한다.
 *
 * 좁은 화면(모바일 폭)에서 열이 넘치면 마지막 열이 카드 가장자리에서
 * 뚝 잘려 "스크롤된다"는 신호가 전혀 없다 — 실제로는 만질 수 있는데
 * 눈으로는 깨진 레이아웃처럼 보인다. 이 시스템은 그림자를 쓰지 않는
 * 원칙이라(card.tsx 엘리베이션 주석 참고) box-shadow로 힌트를 주는
 * 대신, 스크롤 가능한 방향의 표 자체를 mask-image로 페이드시킨다 —
 * 배경색을 새로 칠하는 게 아니라 표 픽셀 자체가 옅어지므로 어떤 카드
 * 배경 위에서도 이질감 없이 맞는다.
 */
function Table({
  className,
  density = 'default',
  label,
  children,
  ...props
}: React.ComponentProps<'table'> & { density?: TableDensity; label: string }) {
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const [fade, setFade] = React.useState<{ left: boolean; right: boolean }>({ left: false, right: false })
  const [viewportWidth, setViewportWidth] = React.useState<number | null>(null)

  const updateFade = React.useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setFade({
      left: el.scrollLeft > 1,
      right: el.scrollLeft + el.clientWidth < el.scrollWidth - 1,
    })
    setViewportWidth(el.clientWidth)
  }, [])

  React.useLayoutEffect(() => {
    updateFade()
    const el = scrollRef.current
    if (!el) return
    const ro = new ResizeObserver(updateFade)
    ro.observe(el)
    return () => ro.disconnect()
  }, [updateFade, children])

  const FADE_PX = 20
  const maskImage = fade.left || fade.right
    ? `linear-gradient(to right, ${fade.left ? 'transparent, black ' + FADE_PX + 'px' : 'black'}, black calc(100% - ${fade.right ? FADE_PX : 0}px), ${fade.right ? 'transparent' : 'black'})`
    : undefined

  /*
   * --table-viewport-width는 스크롤 그릇에서 눈에 보이는 폭(clientWidth)이다.
   * 표 전체 폭에 걸친 칸(colSpan) 안에 빈 결과나 오류 안내처럼 가운데에
   * 놓을 것이 있을 때, 그 칸은 가로 스크롤 전체 폭만큼 넓어 그 가운데가
   * 화면 밖으로 나간다. 안내를 이 폭으로 잡고 sticky left-0으로 세우면 어디까지
   * 굴렀든 보이는 영역 가운데에 온다(DataTable의 상태 칸이 쓴다). 재기 전에는
   * 변수가 없어 그 칸의 폭이 auto로 돌아가므로 처음 그릴 때도 깨지지 않는다.
   */
  const style: React.CSSProperties & Record<'--table-viewport-width', string | undefined> = {
    '--table-viewport-width': viewportWidth === null ? undefined : `${viewportWidth}px`,
    ...(maskImage ? { WebkitMaskImage: maskImage, maskImage } : {}),
  }

  return (
    <TableDensityContext.Provider value={density}>
      <div
        ref={scrollRef}
        data-slot="table-container"
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={updateFade}
        style={style}
        className={cn(
          'w-full overflow-x-auto rounded-md border outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-2',
          /*
           * Card surface 안에서는 바깥선을 두지 않는다. 흰 구획 자체가 표의
           * 틀이라 선을 두르면 틀이 두 겹이 된다(배경 층 규칙).
           */
          'in-[[data-slot=card][data-variant=surface]]:border-transparent',
          className,
        )}
      >
        <table data-slot="table" className="w-full caption-bottom text-body-3-regular" {...props}>
          {children}
        </table>
      </div>
    </TableDensityContext.Provider>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<'thead'>) {
  return <thead data-slot="table-header" className={cn('bg-surface-raised', className)} {...props} />
}

/*
 * 마지막 행의 아래 테두리를 지운다 — 표 바깥에 이미 wrapper 테두리가
 * 있어 겹치면 두 줄로 보인다. thead의 머리 행은 건드리지 않아야 하므로
 * (본문과 갈라주는 테두리는 항상 있어야 한다) TableRow 자체가 아니라
 * TableBody의 직계 자식에만 건다.
 */
function TableBody({ className, ...props }: React.ComponentProps<'tbody'>) {
  return (
    <tbody data-slot="table-body" className={cn('[&>tr:last-child]:border-b-0', className)} {...props} />
  )
}

/*
 * 행은 면이지 테두리 있는 컨트롤이 아니다 — hover를 배경으로 나타낸다
 * (Input·Select·Checkbox의 hover는 테두리지만, 그건 테두리 있는
 * 껍데기를 가진 컨트롤이라서다). group을 달아 sticky 칸이 행의
 * hover·selected 배경을 함께 따라가게 한다 — sticky 칸은 자기 배경을
 * 따로 칠하므로 group 없이는 행이 물들어도 그 칸만 그대로다.
 */
function TableRow({
  className,
  selected,
  ...props
}: React.ComponentProps<'tr'> & { selected?: boolean }) {
  const density = React.useContext(TableDensityContext)
  return (
    <tr
      data-slot="table-row"
      data-state={selected ? 'selected' : undefined}
      className={cn(
        'group border-b transition-colors',
        'hover:bg-muted/50 data-[state=selected]:bg-accent',
        density === 'compact' ? 'h-row-compact' : 'h-row',
        className,
      )}
      {...props}
    />
  )
}

/*
 * 표 칸 바로 안의 Checkbox는 블록으로 세운다. Checkbox는 inline-block인
 * button이라 칸 안에서 글자 기준선에 앉는데, 꺼진 상자는 안에 글자 줄이
 * 없어 아래 가장자리가 기준선에 붙고 행 가운데보다 위로 떴다. 블록이면
 * 칸의 align-middle이 상자 자체를 행 가운데에 놓는다. 가로 자리는 칸의
 * 정렬을 따르지 않으므로 가운데가 필요하면 부르는 쪽이 mx-auto를 준다.
 */
const CHECKBOX_IN_CELL = '[&>[data-slot=checkbox]]:flex'

/*
 * 고정 칸의 배경은 불투명해야 한다. 가로로 구르면 다른 칸이 이 칸 밑을
 * 지나가므로, 행 hover의 bg-muted/50을 그대로 쓰면 반쯤 비쳐 밑의 글자가
 * 겹쳐 보였다. 그래서 바탕색은 표가 놓인 면으로 칠하고, hover일 때는 그 위에
 * 같은 muted/50을 한 겹 그림(gradient 한 색)으로 얹는다 — 행의 다른 칸이
 * 표 바탕 위에 muted/50을 얹은 것과 같은 색이 되면서 밑은 가린다.
 * 선택된 행은 bg-accent가 이미 불투명이라 얹은 겹을 걷는다.
 */
const STICKY_CELL = cn(
  /*
   * 표가 놓인 면은 --table-surface로 받는다. Card surface가 card로 알려 주고,
   * 아무도 알려 주지 않으면 background다. 다크에서 표가 card 위에 놓였을 때
   * background로 칠하면 고정 칸만 한 단계 어둡게 끊겼다.
   */
  'bg-(--table-surface,var(--color-background)) sticky left-0 z-sticky',
  'group-hover:bg-linear-to-r group-hover:from-muted/50 group-hover:to-muted/50',
  'group-data-[state=selected]:bg-accent group-data-[state=selected]:bg-none',
)

/*
 * sticky는 첫 열을 고정할 때만 켠다. 배경은 group-hover·
 * group-data-[state=selected]로 부모 행의 배경을 그대로 따라간다 —
 * 그렇지 않으면 스크롤로 다른 칸이 밑을 지나갈 때 고정된 칸만 색이
 * 어긋난다.
 */
function TableHead({
  className,
  numeric,
  sticky,
  sortable,
  sortDirection = false,
  onClick,
  children,
  ...props
}: React.ComponentProps<'th'> & {
  numeric?: boolean
  sticky?: boolean
  sortable?: boolean
  sortDirection?: 'asc' | 'desc' | false
}) {
  const ariaSort = sortDirection === false ? 'none' : sortDirection === 'asc' ? 'ascending' : 'descending'

  return (
    <th
      scope="col"
      data-slot="table-head"
      /*
       * aria-sort는 정렬 가능한 열에만 싣는다. 정렬 가능하지 않은 열에
       * 'none'을 실으면 보조 기술에 정렬할 수 있다고 말하는 것이 된다.
       */
      aria-sort={sortable ? ariaSort : undefined}
      onClick={sortable ? undefined : onClick}
      className={cn(
        /*
         * relative는 sortable일 때만 뜻이 있다 — 아래 button의 ::after가
         * absolute로 이 th를 기준 삼아 누를 자리를 칸 전체로 넓힌다(비정렬
         * 열도 relative 자체는 부작용이 없어 조건 없이 둔다).
         */
        'text-muted-foreground relative h-full px-3 text-left align-middle text-caption-1-semibold whitespace-nowrap',
        numeric && 'text-right',
        sticky && 'bg-surface-raised sticky left-0 z-sticky',
        CHECKBOX_IN_CELL,
        className,
      )}
      {...props}
    >
      {sortable ? (
        <button
          type="button"
          data-slot="table-sort-button"
          /*
           * TableHead의 공개 onClick은 보통 올라앉는 th를 기준으로
           * 타입이 잡혀 있다(정렬 불가능한 열은 currentTarget.scope
           * 같은 th 전용 멤버를 그대로 읽을 수 있어야 하므로 props
           * 전체를 넓히지 않는다). 정렬 가능한 열은 같은 핸들러를
           * 안쪽 button으로 그대로 넘길 뿐이라 여기서만 좁혀 쓴다.
           */
          onClick={onClick as React.MouseEventHandler<HTMLButtonElement> | undefined}
          /*
           * button 자체는 흐름 안에 둔다. 예전에는 button을 absolute
           * inset-0으로 th 전체에 덮었는데, absolute 자식은 열 폭 계산에
           * 들어가지 않아 머리 글자가 폭을 못 잡았다 — 행이 있을 때는 칸
           * 내용이 대신 폭을 벌려 가려졌지만, 빈 결과·불러오는 중·좁은 숫자
           * 열에서는 열이 글자보다 좁아져 머리끼리 겹쳤다.
           *
           * 누를 자리는 ::after가 넓힌다. h-full(퍼센트 높이)은 th 안에서
           * 먹지 않으므로(표 칸의 안쪽 높이는 명시 높이로 안 친다) button만
           * 두면 글자 한 줄 높이만 눌린다. ::after를 absolute inset-0으로
           * relative인 th에 붙이면 칸 전체가 button의 일부로 눌리고, 포커스
           * 링도 그 ::after에 그려 칸 전체를 두른다.
           *
           * 숫자 열은 flex-row-reverse로 아이콘을 글자 앞에 두고 justify-start로
           * 오른쪽 끝에 붙인다 — 뒤집힌 줄에서는 시작이 오른쪽이다. 머리 글자의
           * 오른쪽 끝이 아래 숫자의 오른쪽 끝과 맞는다.
           */
          className={cn(
            'text-muted-foreground hover:text-foreground flex w-full items-center justify-start gap-1 outline-none',
            'after:absolute after:inset-0 after:rounded focus-visible:after:ring-ring/50 focus-visible:after:ring-2',
            numeric && 'flex-row-reverse',
          )}
        >
          {children}
          {/*
           * 방향 아이콘 자리는 정렬되지 않은 열에도 남긴다. 나타났다 사라지면
           * 누를 때마다 머리의 너비가 바뀌어 표가 튄다.
           */}
          <ChevronUp
            data-slot="table-sort-indicator"
            size={12}
            aria-hidden
            className={cn(
              'shrink-0 transition-transform',
              sortDirection === false && 'opacity-0',
              sortDirection === 'desc' && 'rotate-180',
            )}
          />
        </button>
      ) : (
        children
      )}
    </th>
  )
}

function TableCell({
  className,
  numeric,
  sticky,
  ...props
}: React.ComponentProps<'td'> & { numeric?: boolean; sticky?: boolean }) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        'px-3 align-middle text-body-3-regular whitespace-nowrap',
        numeric && 'text-right tabular-nums',
        sticky && STICKY_CELL,
        CHECKBOX_IN_CELL,
        className,
      )}
      {...props}
    />
  )
}

export { Table, TableHeader, TableBody, TableRow, TableHead, TableCell }
