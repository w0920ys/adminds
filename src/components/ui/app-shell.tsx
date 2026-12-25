import * as React from 'react'
import { ChevronRight, Menu } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

/*
 * 로고 + 섹션 내비 + (선택) 우측 하단 액션(테마 토글 등)을 담는 레이아웃
 * 셸. adminds에 사이드바/앱셸이 없어 새로 더한다.
 *
 * 별도 오버레이 상태 없이 반응형을 해결한다 — md 이상은 좌측 고정
 * 사이드바, 그 아래 폭에서는 상단 바 + 햄버거로 여는 슬라이드 메뉴로
 * 바뀐다.
 *
 * [실패 모드 기록] 처음엔 모바일에서 nav를 상단에 가로 스크롤 필(pill)
 * 목록으로 그렸다 — 항목이 5~6개일 땐 괜찮았는데, 실제로 11개짜리 nav가
 * 생기니 한 화면에 2~3개만 보이고 나머지는 옆으로 밀어야만 찾을 수 있어
 * 오히려 desktop 사이드바보다 훨씬 불편해졌다(전체 목록이 한눈에 안
 * 보임 · 작은 탭 영역 · 가로 스크롤은 스크린리더/키보드 내비에도 약함).
 * 항목 수가 늘어도 무너지지 않는 표준 모바일 패턴(햄버거 → 세로 목록
 * Sheet)으로 바꿨다 — desktop 사이드바와 똑같은 세로 나열이라 nav가
 * 몇 개든 스크롤 하나로 전부 보인다.
 */
export interface AppShellNavItem {
  id: string
  label: string
  icon?: React.ComponentType<{ className?: string }>
}

/*
 * 메뉴 묶음. 어드민 메뉴는 수십 개라 평평한 목록으로는 찾을 수 없어 화면마다
 * 묶음 제목과 접고 펴기를 따로 엮었다 — 그 일을 셸이 맡는다. nav에 항목과
 * 묶음을 섞어 넣을 수 있고, 묶음이 하나도 없으면 예전의 평평한 목록 그대로다.
 * 묶음 안에 묶음은 두지 않는다(한 단계만).
 */
export interface AppShellNavGroup {
  id: string
  label: string
  icon?: React.ComponentType<{ className?: string }>
  items: AppShellNavItem[]
}

export type AppShellNavEntry = AppShellNavItem | AppShellNavGroup

export function isAppShellNavGroup(entry: AppShellNavEntry): entry is AppShellNavGroup {
  return 'items' in entry
}

/** 항목 id가 든 묶음의 id. 묶음 밖에 있거나 없는 id면 undefined */
export function findAppShellNavGroupId(nav: readonly AppShellNavEntry[], itemId: string | undefined): string | undefined {
  if (itemId === undefined) return undefined
  return nav.find((entry) => isAppShellNavGroup(entry) && entry.items.some((item) => item.id === itemId))?.id
}

/** 펼친 묶음 목록에 지금 화면의 묶음을 더한다. 이미 있거나 묶음 밖이면 같은 배열을 돌려준다 */
export function withActiveNavGroupOpen(
  nav: readonly AppShellNavEntry[],
  openGroups: readonly string[],
  activeId: string | undefined,
): readonly string[] {
  const groupId = findAppShellNavGroupId(nav, activeId)
  if (groupId === undefined || openGroups.includes(groupId)) return openGroups
  return [...openGroups, groupId]
}

export function AppShell({
  brand,
  nav,
  activeId,
  onNavigate,
  openGroups,
  defaultOpenGroups,
  onOpenGroupsChange,
  actions,
  children,
  className,
}: {
  /**
   * 로고 자리. 정적 텍스트뿐 아니라 상위 모드 전환 드롭다운처럼 인터랙티브한
   * 조합도 여기 넣을 수 있다 — 이 셸은 그 안에 뭐가 있는지 알 필요가 없다.
   */
  brand: React.ReactNode
  /** 항목과 묶음을 섞어 넣는다. 묶음이 없으면 평평한 목록이다 */
  nav: AppShellNavEntry[]
  activeId?: string
  onNavigate?: (id: string) => void
  /**
   * 펼친 묶음의 id. 주면 부모가 쥐고(제어), 안 주면 셸이 스스로 든다.
   * 어느 쪽이든 activeId가 든 묶음은 처음에, 그리고 activeId가 다른 묶음으로
   * 옮겨 갈 때 펼쳐진다 — 제어일 때는 onOpenGroupsChange로 그 값을 알린다.
   */
  openGroups?: readonly string[]
  /** 비제어일 때 처음 펼쳐 둘 묶음. activeId의 묶음은 넣지 않아도 펼쳐진다 */
  defaultOpenGroups?: readonly string[]
  onOpenGroupsChange?: (openGroups: string[]) => void
  actions?: React.ReactNode
  children: React.ReactNode
  /**
   * 원본(momeokji-admin)엔 없던 확장 포인트 — 실제 화면에서는 항상
   * 비워 두고 md:h-svh를 그대로 쓴다. 이 문서 페이지의 Playground처럼
   * 셸을 페이지 안 한 상자에 가둬 미리 보여야 할 때만 md:h-[420px] 같은
   * 값으로 뷰포트 기준 높이를 덮어써 쓴다.
   */
  className?: string
}) {
  // 모바일 슬라이드 메뉴 열림 상태 — 여기서 들고 있어야 항목 클릭 시
  // onNavigate를 부른 다음 메뉴를 곧바로 닫을 수 있다(안 닫으면 페이지만
  // 바뀌고 메뉴가 그대로 덮고 있어서 바뀐 걸 못 봄).
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false)

  const handleMobileNavigate = (id: string) => {
    onNavigate?.(id)
    setMobileNavOpen(false)
  }

  /*
   * 지금 화면의 묶음은 펼친 채 시작한다. 접힌 묶음 안에 지금 위치가 숨어
   * 있으면 어느 메뉴에 와 있는지 메뉴에서 읽을 수 없다. 비제어일 때는 첫
   * 상태와, activeId가 바뀐 그리기 도중에 바로 더한다 — effect로 미루면 다른
   * 묶음으로 옮긴 직후 한 번은 접힌 채 그려진다. 사용자가 그 묶음을 다시
   * 접는 것은 막지 않는다 — 다음에 activeId가 바뀔 때까지 접힌 채 남는다.
   */
  const [internalOpenGroups, setInternalOpenGroups] = React.useState<readonly string[]>(() =>
    withActiveNavGroupOpen(nav, defaultOpenGroups ?? [], activeId),
  )
  const [openedForActiveId, setOpenedForActiveId] = React.useState(activeId)
  if (openGroups === undefined && openedForActiveId !== activeId) {
    setOpenedForActiveId(activeId)
    setInternalOpenGroups((current) => withActiveNavGroupOpen(nav, current, activeId))
  }
  const currentOpenGroups = openGroups !== undefined ? openGroups : internalOpenGroups

  /* 제어일 때는 부모의 값을 그리는 도중에 바꿀 수 없으므로 알리기만 한다 */
  const notifiedActiveId = React.useRef<string | undefined>(undefined)
  React.useEffect(() => {
    if (openGroups === undefined || notifiedActiveId.current === activeId) return
    notifiedActiveId.current = activeId
    const next = withActiveNavGroupOpen(nav, openGroups, activeId)
    if (next !== openGroups) onOpenGroupsChange?.([...next])
  }, [activeId, nav, openGroups, onOpenGroupsChange])

  const toggleGroup = (groupId: string) => {
    const next = currentOpenGroups.includes(groupId)
      ? currentOpenGroups.filter((id) => id !== groupId)
      : [...currentOpenGroups, groupId]
    if (openGroups === undefined) setInternalOpenGroups(next)
    onOpenGroupsChange?.(next)
  }

  return (
    // 긴 메뉴 이름이 말줄임될 때 전체 이름을 Tooltip으로 보인다. 셸 안에
    // Provider를 따로 두어 부르는 쪽이 TooltipProvider를 깔지 않아도 된다.
    <TooltipProvider delayDuration={300}>
      {/*
       * md 이상에서만 뷰포트 높이로 못 박는다(md:h-svh) — 그래야 아래 main의
       * overflow-y-auto가 실제로 갇힌 컨테이너를 갖고 내부 스크롤을 한다.
       * min-h-svh였을 때는 콘텐츠가 넘치면 셸 자체가 그만큼 늘어나 버려
       * main이 "넘칠 일 없는 상자"가 되고, overflow-y-auto가 죽은 채로
       * 문서 전체가 스크롤됐다 — 네비 클릭 시 main.scrollTop이 0에
       * 고정되는 형태로 드러났다. 모바일은 그대로 셸 전체가 페이지처럼
       * 자연스럽게 스크롤되는 편이 사이드바 없는 레이아웃에 더 맞는다.
       *
       * 배경 층: 셸 바탕은 canvas, 사이드바와 모바일 상단 바는 구획이라
       * bg-card로 얹는다. 면의 밝기 차이로 갈리므로 사이드바 오른쪽 선과
       * 상단 바 아래 선은 두지 않는다.
       */}
      <div
        data-slot="app-shell"
        className={cn('bg-canvas text-foreground flex flex-col md:h-svh md:flex-row', className)}
      >
        <aside data-slot="app-shell-sidebar" className="bg-card hidden min-w-0 shrink-0 flex-col md:flex md:w-56">
          <div className="text-body-2-semibold flex h-14 items-center gap-2 px-4">{brand}</div>
          {nav.length > 0 && (
            /*
             * overflow-x-hidden: 세로로만 구른다. overflow-y-auto만 두면 가로도
             * auto로 풀려, 말줄임 없이 넘친 메뉴 이름이 메뉴에 가로 스크롤을 만들었다.
             */
            <nav className="flex flex-1 flex-col gap-0.5 overflow-x-hidden overflow-y-auto px-2" aria-label="대시보드 섹션">
              <NavList
                nav={nav}
                activeId={activeId}
                openGroups={currentOpenGroups}
                onToggleGroup={toggleGroup}
                onSelect={(id) => onNavigate?.(id)}
              />
            </nav>
          )}
          {actions && <div className={cn('border-t p-2', nav.length === 0 && 'mt-auto')}>{actions}</div>}
        </aside>

        <header className="bg-card md:hidden">
          <div className="text-body-2-semibold flex h-14 items-center gap-2 px-4">
            {nav.length > 0 && (
              <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="-ml-2 shrink-0" aria-label="메뉴 열기">
                    <Menu className="size-5" aria-hidden />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" size="sm" className="gap-2">
                  <SheetHeader className="p-0">
                    <SheetTitle className="text-body-2-semibold">메뉴</SheetTitle>
                  </SheetHeader>
                  <nav className="-mx-2 flex flex-col gap-0.5" aria-label="대시보드 섹션">
                    <NavList
                      nav={nav}
                      activeId={activeId}
                      openGroups={currentOpenGroups}
                      onToggleGroup={toggleGroup}
                      onSelect={handleMobileNavigate}
                    />
                  </nav>
                </SheetContent>
              </Sheet>
            )}
            <div className="flex flex-1 items-center justify-between gap-2">
              {brand}
              {actions}
            </div>
          </div>
        </header>

        <main data-slot="app-shell-main" className="min-h-0 min-w-0 flex-1 md:overflow-y-auto">
          {children}
        </main>
      </div>
    </TooltipProvider>
  )
}

function NavList({
  nav,
  activeId,
  openGroups,
  onToggleGroup,
  onSelect,
}: {
  nav: readonly AppShellNavEntry[]
  activeId?: string
  openGroups: readonly string[]
  onToggleGroup: (groupId: string) => void
  onSelect: (id: string) => void
}) {
  return nav.map((entry) =>
    isAppShellNavGroup(entry) ? (
      <NavGroup
        key={entry.id}
        group={entry}
        open={openGroups.includes(entry.id)}
        activeId={activeId}
        onToggle={() => onToggleGroup(entry.id)}
        onSelect={onSelect}
      />
    ) : (
      <NavButton key={entry.id} item={entry} active={entry.id === activeId} onClick={() => onSelect(entry.id)} />
    ),
  )
}

/*
 * 묶음 제목은 펼치고 접는 버튼이다. 항목(muted)보다 진한 글자로 위계를
 * 나누고, 펼친 항목은 한 칸 들여 어느 묶음에 속하는지 보이게 한다.
 * 접힌 묶음의 항목은 그리지 않는다 — 감춰 둔 버튼이 Tab 순서에 남지 않게.
 */
function NavGroup({
  group,
  open,
  activeId,
  onToggle,
  onSelect,
}: {
  group: AppShellNavGroup
  open: boolean
  activeId?: string
  onToggle: () => void
  onSelect: (id: string) => void
}) {
  const listId = React.useId()
  const Icon = group.icon
  return (
    <div data-slot="app-shell-nav-group" className="flex flex-col gap-0.5">
      <TruncatedNavLabel label={group.label}>
        {(label) => (
          <button
            type="button"
            data-slot="app-shell-nav-group-trigger"
            aria-expanded={open}
            aria-controls={open ? listId : undefined}
            onClick={onToggle}
            className={cn(
              'text-foreground hover:bg-accent flex w-full min-w-0 items-center gap-2 rounded-md px-3 py-2 text-left text-label-2-medium transition-colors',
              'focus-visible:border-ring focus-visible:ring-ring/50 outline-none focus-visible:ring-2',
            )}
          >
            {Icon && <Icon className="size-4 shrink-0" />}
            {label}
            <ChevronRight
              aria-hidden
              className={cn(
                'text-muted-foreground ml-auto size-4 shrink-0 transition-transform',
                open && 'rotate-90',
              )}
            />
          </button>
        )}
      </TruncatedNavLabel>
      {open && (
        <div id={listId} role="group" aria-label={group.label} className="flex flex-col gap-0.5 pl-3">
          {group.items.map((item) => (
            <NavButton key={item.id} item={item} active={item.id === activeId} onClick={() => onSelect(item.id)} />
          ))}
        </div>
      )}
    </div>
  )
}

/*
 * 긴 메뉴 이름은 한 줄에서 말줄임하고, 실제로 잘렸을 때만 Tooltip으로
 * 전체 이름을 보인다. 잘리지 않은 이름에 같은 글을 또 띄우면 소음이다.
 * 잘렸는지는 열리려는 순간에 잰다 — 메뉴 폭은 고정이지만 글꼴이 늦게
 * 오면 같은 이름도 잘렸다 안 잘렸다 할 수 있다.
 */
function TruncatedNavLabel({
  label,
  children,
}: {
  label: string
  children: (label: React.ReactNode) => React.ReactElement
}) {
  const labelRef = React.useRef<HTMLSpanElement>(null)
  const [open, setOpen] = React.useState(false)

  const handleOpenChange = (next: boolean) => {
    const el = labelRef.current
    setOpen(next && el !== null && el.scrollWidth > el.clientWidth)
  }

  return (
    <Tooltip open={open} onOpenChange={handleOpenChange}>
      <TooltipTrigger asChild>
        {children(
          <span ref={labelRef} data-slot="app-shell-nav-label" className="min-w-0 truncate">
            {label}
          </span>,
        )}
      </TooltipTrigger>
      <TooltipContent side="right" align="start">
        {label}
      </TooltipContent>
    </Tooltip>
  )
}

function NavButton({
  item,
  active,
  onClick,
}: {
  item: AppShellNavItem
  active: boolean
  onClick: () => void
}) {
  const Icon = item.icon
  return (
    <TruncatedNavLabel label={item.label}>
      {(label) => (
        <button
          type="button"
          onClick={onClick}
          aria-current={active ? 'page' : undefined}
          className={cn(
            'flex w-full min-w-0 items-center gap-2 rounded-md px-3 py-2 text-left text-label-2-medium transition-colors',
            active
              ? 'bg-accent text-accent-foreground'
              : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
            'focus-visible:border-ring focus-visible:ring-ring/50 outline-none focus-visible:ring-2',
          )}
        >
          {Icon && <Icon className="size-4 shrink-0" />}
          {label}
        </button>
      )}
    </TruncatedNavLabel>
  )
}
