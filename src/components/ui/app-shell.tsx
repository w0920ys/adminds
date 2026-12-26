import * as React from 'react'
import { ChevronLeft, ChevronRight, Menu } from 'lucide-react'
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
  /**
   * 주면 항목이 링크(a)가 된다. 새 탭으로 열기와 주소 복사가 살아 있고, 그냥 누르면
   * 주소로 가지 않고 onNavigate를 부른다. 라우터를 쓰는 화면은 거기서 이동한다.
   */
  href?: string
  /** 이름 오른쪽 끝에 붙는 표시. 새로 바뀐 문서의 점처럼 짧은 것만 둔다 */
  badge?: React.ReactNode
  /**
   * 항목 아래에 한 칸 들여 늘 보이는 하위 항목. 묶음과 달리 접지 않고, 부모도
   * 스스로 갈 곳이 있는 항목이다. 하위 항목 아래에 또 두지는 않는다(한 단계만).
   */
  children?: AppShellNavItem[]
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

/*
 * header 배치의 위 바에 놓이는 큰 갈래(문서 사이트의 섹션 같은 것). nav를 주면
 * 좁은 화면의 메뉴 서랍에서 그 갈래를 눌렀을 때 이동하지 않고 그 갈래의 메뉴를
 * 먼저 펼쳐 보인다. nav가 없으면 바로 이동한다.
 */
export interface AppShellTopNavItem {
  id: string
  label: string
  href?: string
  nav?: AppShellNavEntry[]
}

export function isAppShellNavGroup(entry: AppShellNavEntry): entry is AppShellNavGroup {
  return 'items' in entry
}

/** 항목이 itemId이거나 그 하위 항목 중에 itemId가 있다 */
function containsNavItem(item: AppShellNavItem, itemId: string): boolean {
  return item.id === itemId || (item.children ?? []).some((child) => child.id === itemId)
}

/** 항목 id가 든 묶음의 id. 묶음 밖에 있거나 없는 id면 undefined. 하위 항목도 그 묶음에 든 것으로 본다 */
export function findAppShellNavGroupId(nav: readonly AppShellNavEntry[], itemId: string | undefined): string | undefined {
  if (itemId === undefined) return undefined
  return nav.find((entry) => isAppShellNavGroup(entry) && entry.items.some((item) => containsNavItem(item, itemId)))?.id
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

/**
 * 메뉴 칸 안에서 지금 항목이 보이지 않으면 칸 가운데로 굴린다. 이미 보이면 손대지 않는다.
 * scrollIntoView는 쓰지 않는다. 그것은 본문과 문서까지 함께 굴려 화면이 통째로 밀린다.
 */
function revealActiveNavItem(container: HTMLElement | null): void {
  const item = container?.querySelector<HTMLElement>('[aria-current="page"]')
  if (!container || !item) return
  const box = container.getBoundingClientRect()
  const itemBox = item.getBoundingClientRect()
  if (itemBox.top >= box.top && itemBox.bottom <= box.bottom) return
  container.scrollTop += itemBox.top - box.top - (box.height - itemBox.height) / 2
}

/** 링크 항목을 그냥 눌렀는지. 새 탭, 새 창, 저장처럼 브라우저가 맡을 누름은 가로채지 않는다 */
function isPlainClick(event: React.MouseEvent): boolean {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
}

export function AppShell({
  layout = 'sidebar',
  brand,
  nav,
  navLabel,
  topNav,
  activeTopId,
  activeId,
  onNavigate,
  openGroups,
  defaultOpenGroups,
  onOpenGroupsChange,
  actions,
  aside,
  children,
  className,
}: {
  /**
   * 화면 틀의 배치. sidebar는 로고와 메뉴가 왼쪽 사이드바 한 줄기에 선다.
   * header는 위 바에 로고, 큰 갈래(topNav), 전역 동작을 두고 왼쪽에는 지금 갈래의
   * 메뉴만, 오른쪽에는 aside(목차 자리)를 둔다. 문서 사이트처럼 갈래가 여럿이고
   * 갈래마다 메뉴가 긴 화면에 쓴다.
   */
  layout?: 'sidebar' | 'header'
  /**
   * 로고 자리. 정적 텍스트뿐 아니라 상위 모드 전환 드롭다운처럼 인터랙티브한
   * 조합도 여기 넣을 수 있다 — 이 셸은 그 안에 뭐가 있는지 알 필요가 없다.
   */
  brand: React.ReactNode
  /** 항목과 묶음을 섞어 넣는다. 묶음이 없으면 평평한 목록이다 */
  nav: AppShellNavEntry[]
  /**
   * 메뉴 목록의 이름. 스크린리더가 메뉴를 이 이름으로 읽고, header 배치에서는
   * 왼쪽 메뉴 맨 위와 메뉴 서랍 머리에도 보인다. 비우면 '대시보드 섹션'이다.
   */
  navLabel?: string
  /** header 배치의 위 바에 놓이는 큰 갈래. sidebar 배치에서는 쓰지 않는다 */
  topNav?: AppShellTopNavItem[]
  /** 지금 화면이 든 큰 갈래의 id */
  activeTopId?: string
  activeId?: string
  /** 항목이나 큰 갈래를 눌렀을 때. 링크 항목(href)이면 그 주소도 함께 넘긴다 */
  onNavigate?: (id: string, href?: string) => void
  /**
   * 펼친 묶음의 id. 주면 부모가 쥐고(제어), 안 주면 셸이 스스로 든다.
   * 어느 쪽이든 activeId가 든 묶음은 처음에, 그리고 activeId가 다른 묶음으로
   * 옮겨 갈 때 펼쳐진다 — 제어일 때는 onOpenGroupsChange로 그 값을 알린다.
   */
  openGroups?: readonly string[]
  /** 비제어일 때 처음 펼쳐 둘 묶음. activeId의 묶음은 넣지 않아도 펼쳐진다 */
  defaultOpenGroups?: readonly string[]
  onOpenGroupsChange?: (openGroups: string[]) => void
  /** sidebar 배치에서는 사이드바 하단(좁은 화면은 상단 바 오른쪽), header 배치에서는 위 바 오른쪽 */
  actions?: React.ReactNode
  /**
   * header 배치에서 본문 오른쪽에 붙는 칸. 목차처럼 본문을 따라 읽는 길잡이를 둔다.
   * 본문 폭을 지키려고 xl 이상에서만 보이고, 비어 있으면 자리도 차지하지 않는다.
   */
  aside?: React.ReactNode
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

  const handleMobileNavigate = (id: string, href?: string) => {
    onNavigate?.(id, href)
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

  /*
   * 처음 그릴 때와 지금 항목이 바뀔 때, 지금 항목이 메뉴 칸 밖에 있으면 보이게 굴린다.
   * 메뉴가 길면 아래쪽 항목의 화면으로 들어왔을 때 메뉴에서 지금 위치를 찾을 수 없다.
   * 묶음이 펼쳐진 뒤에 재야 하므로 그리기가 끝난 layout effect에서 한다.
   */
  const sidebarNavRef = React.useRef<HTMLElement>(null)
  React.useLayoutEffect(() => {
    revealActiveNavItem(sidebarNavRef.current)
  }, [activeId])

  const mainId = React.useId()

  if (layout === 'header') {
    return (
      <HeaderLayout
        brand={brand}
        nav={nav}
        navLabel={navLabel}
        topNav={topNav}
        activeTopId={activeTopId}
        activeId={activeId}
        onNavigate={onNavigate}
        openGroups={currentOpenGroups}
        onToggleGroup={toggleGroup}
        actions={actions}
        aside={aside}
        sidebarNavRef={sidebarNavRef}
        mainId={mainId}
        className={className}
      >
        {children}
      </HeaderLayout>
    )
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
        <SkipToMain targetId={mainId} />
        <aside data-slot="app-shell-sidebar" className="bg-card hidden min-w-0 shrink-0 flex-col md:flex md:w-56">
          <div className="text-body-2-semibold flex h-14 items-center gap-2 px-4">{brand}</div>
          {nav.length > 0 && (
            /*
             * overflow-x-hidden: 세로로만 구른다. overflow-y-auto만 두면 가로도
             * auto로 풀려, 말줄임 없이 넘친 메뉴 이름이 메뉴에 가로 스크롤을 만들었다.
             */
            <nav
              ref={sidebarNavRef}
              className="flex flex-1 flex-col gap-0.5 overflow-x-hidden overflow-y-auto px-2"
              aria-label={navLabel ?? '대시보드 섹션'}
            >
              <NavList
                nav={nav}
                activeId={activeId}
                openGroups={currentOpenGroups}
                onToggleGroup={toggleGroup}
                onSelect={(id, href) => onNavigate?.(id, href)}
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
                  <nav className="-mx-2 flex flex-col gap-0.5" aria-label={navLabel ?? '대시보드 섹션'}>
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

        <main id={mainId} tabIndex={-1} data-slot="app-shell-main" className="min-h-0 min-w-0 flex-1 outline-none md:overflow-y-auto">
          {children}
        </main>
      </div>
    </TooltipProvider>
  )
}

/*
 * header 배치. 위 바(로고, 큰 갈래, 전역 동작)가 화면 폭 전체를 덮고, 그 아래에
 * 왼쪽 메뉴와 본문이 놓인다. 본문 안에서는 내용과 aside를 가운데 정렬한 한 줄로
 * 세운다.
 *
 * 좁은 화면에서도 위 바는 그대로 서고 본문만 구른다. sidebar 배치는 좁은 화면에서
 * 셸 전체가 페이지처럼 구르지만, 이 배치는 목차와 절 주소가 본문 칸 하나를 스크롤
 * 면으로 삼으므로 폭과 상관없이 화면 높이에 못 박는다(h-svh).
 *
 * 배경 층은 sidebar 배치와 같다. 바탕은 canvas, 위 바와 왼쪽 메뉴는 구획이라
 * bg-card로 얹고, 면의 밝기가 가르므로 위 바 아래 선과 메뉴 오른쪽 선은 두지 않는다.
 * 화면 틀의 스크롤 면(왼쪽 메뉴, 본문)은 막대를 감춘다(scrollbar-none).
 */
/*
 * 본문으로 건너뛰기. 셸의 첫 번째 포커스 자리라 Tab을 처음 누르면 화면 왼쪽 위에 떠오르고,
 * 누르면 메뉴를 지나치지 않고 본문(main)으로 포커스를 옮긴다(WCAG 2.4.1). 메뉴가 스무 개를
 * 넘는 어드민에서는 이것이 없으면 화면마다 Tab을 스무 번 넘게 눌러야 본문에 닿는다.
 *
 * 주소의 #을 바꾸지 않고 포커스만 옮긴다. 해시로 화면을 고르는 앱에서 href대로 이동하면
 * 화면이 바뀌어 버린다. href는 새 탭으로 열거나 스크립트가 없을 때를 위해 남겨 둔다.
 */
function SkipToMain({ targetId }: { targetId: string }) {
  return (
    <a
      href={`#${targetId}`}
      data-slot="app-shell-skip-link"
      onClick={(event) => {
        event.preventDefault()
        document.getElementById(targetId)?.focus()
      }}
      className="bg-background text-foreground text-label-2-medium ring-ring/50 z-popover sr-only rounded-md shadow-popover ring-2 focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:px-3 focus:py-2"
    >
      본문으로 건너뛰기
    </a>
  )
}

function HeaderLayout({
  brand,
  nav,
  navLabel,
  topNav,
  activeTopId,
  activeId,
  onNavigate,
  openGroups,
  onToggleGroup,
  actions,
  aside,
  sidebarNavRef,
  mainId,
  className,
  children,
}: {
  brand: React.ReactNode
  nav: AppShellNavEntry[]
  navLabel?: string
  topNav?: AppShellTopNavItem[]
  activeTopId?: string
  activeId?: string
  onNavigate?: (id: string, href?: string) => void
  openGroups: readonly string[]
  onToggleGroup: (groupId: string) => void
  actions?: React.ReactNode
  aside?: React.ReactNode
  sidebarNavRef: React.RefObject<HTMLElement | null>
  mainId: string
  className?: string
  children: React.ReactNode
}) {
  const label = navLabel ?? '대시보드 섹션'
  return (
    <TooltipProvider delayDuration={300}>
      <div
        data-slot="app-shell"
        data-layout="header"
        className={cn('bg-canvas text-foreground flex h-svh flex-col', className)}
      >
        <SkipToMain targetId={mainId} />
        <header data-slot="app-shell-header" className="bg-card flex h-14 shrink-0 items-center gap-2 px-4 md:px-6">
          <div className="text-body-2-semibold flex min-w-0 items-center gap-2">{brand}</div>
          {topNav && topNav.length > 0 && (
            <nav className="ml-6 hidden items-center gap-1 md:flex" aria-label="전역 메뉴">
              {topNav.map((item) => (
                <NavLinkOrButton
                  key={item.id}
                  href={item.href}
                  active={item.id === activeTopId}
                  onSelect={() => onNavigate?.(item.id, item.href)}
                  className="h-control flex items-center rounded-md px-3 text-label-2-medium whitespace-nowrap"
                >
                  {item.label}
                </NavLinkOrButton>
              ))}
            </nav>
          )}
          <div className="ml-auto flex shrink-0 items-center gap-1">
            {actions}
            {nav.length > 0 && (
              <HeaderMobileNav
                nav={nav}
                navLabel={label}
                topNav={topNav}
                activeTopId={activeTopId}
                activeId={activeId}
                onNavigate={onNavigate}
                openGroups={openGroups}
                onToggleGroup={onToggleGroup}
              />
            )}
          </div>
        </header>

        <div className="flex min-h-0 flex-1">
          {nav.length > 0 && (
            <aside data-slot="app-shell-sidebar" className="bg-card hidden min-w-0 shrink-0 flex-col md:flex md:w-56">
              <nav
                ref={sidebarNavRef}
                aria-label={label}
                className="scrollbar-none flex flex-1 flex-col gap-0.5 overflow-x-hidden overflow-y-auto px-2 pt-3 pb-6"
              >
                {navLabel && <p className="text-muted-foreground text-caption-1-regular px-3 pb-2">{navLabel}</p>}
                <NavList
                  nav={nav}
                  activeId={activeId}
                  openGroups={openGroups}
                  onToggleGroup={onToggleGroup}
                  onSelect={(id, href) => onNavigate?.(id, href)}
                />
              </nav>
            </aside>
          )}

          {/*
           * relative: sr-only처럼 absolute로 숨긴 요소의 담는 상자를 본문 칸으로 둔다.
           * 위치를 잡은 조상이 없으면 문서 전체가 담는 상자가 되어, 본문의 overflow에
           * 잘리지 않고 문서에 스크롤 여지를 만든다.
           */}
          <main
            id={mainId}
            tabIndex={-1}
            data-slot="app-shell-main"
            className="scrollbar-none relative min-h-0 min-w-0 flex-1 overflow-y-auto outline-none"
          >
            <div
              data-slot="app-shell-page"
              className="mx-auto flex max-w-6xl gap-10 px-5 py-8 sm:px-8 sm:py-10 md:px-10 md:py-12"
            >
              <div className="min-w-0 flex-1">{children}</div>
              {aside && (
                <div data-slot="app-shell-aside" className="hidden w-56 shrink-0 xl:block xl:empty:hidden">
                  {aside}
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </TooltipProvider>
  )
}

/*
 * header 배치의 좁은 화면 메뉴 서랍. 서랍은 두 화면을 오간다. 지금 갈래의 메뉴가
 * 먼저 보이고, 뒤로 가면 큰 갈래 목록이 보인다. 목록에서 갈래를 눌러도 아직 이동하지
 * 않고 그 갈래의 메뉴를 보여 준다. 문서를 눌러야 이동하고 서랍이 닫힌다.
 *
 * 서랍은 좁은 화면 폭을 다 채운다. 일부만 덮으면 남은 띠로 뒤의 페이지가 비쳐
 * 메뉴와 섞여 보인다. sm 이상에서는 w-80으로 멈춘다.
 */
function HeaderMobileNav({
  nav,
  navLabel,
  topNav,
  activeTopId,
  activeId,
  onNavigate,
  openGroups,
  onToggleGroup,
}: {
  nav: AppShellNavEntry[]
  navLabel: string
  topNav?: AppShellTopNavItem[]
  activeTopId?: string
  activeId?: string
  onNavigate?: (id: string, href?: string) => void
  openGroups: readonly string[]
  onToggleGroup: (groupId: string) => void
}) {
  const [open, setOpen] = React.useState(false)
  /* 'top'이면 큰 갈래 목록, 아니면 그 갈래의 메뉴. 서랍을 열 때마다 지금 갈래로 돌아간다 */
  const [view, setView] = React.useState<string>(activeTopId ?? '')
  const scrollRef = React.useRef<HTMLDivElement>(null)

  const handleOpenChange = (next: boolean) => {
    if (next) setView(activeTopId ?? '')
    setOpen(next)
  }

  const select = (id: string, href?: string) => {
    onNavigate?.(id, href)
    setOpen(false)
  }

  const browsed = topNav?.find((item) => item.id === view)
  const browsedNav = view === activeTopId || !browsed?.nav ? nav : browsed.nav
  const browsedLabel = view === activeTopId || !browsed ? navLabel : browsed.label

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="size-control-lg md:hidden" aria-label="메뉴 열기">
          <Menu className="size-5" aria-hidden />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="bg-card max-w-none gap-2 overflow-hidden border-0 p-3 sm:max-w-xs sm:border-l"
        onOpenAutoFocus={() => requestAnimationFrame(() => revealActiveNavItem(scrollRef.current))}
      >
        <SheetHeader className="h-9 flex-row items-center gap-1 px-1 pr-8">
          {topNav && topNav.length > 0 && view !== 'top' && (
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground size-control-sm"
              onClick={() => setView('top')}
              aria-label="갈래 목록으로 돌아가기"
            >
              <ChevronLeft className="size-4" aria-hidden />
            </Button>
          )}
          <SheetTitle className="text-muted-foreground text-caption-1-regular">
            {view === 'top' ? '메뉴' : browsedLabel}
          </SheetTitle>
        </SheetHeader>
        <div ref={scrollRef} className="scrollbar-none -mx-1 flex min-h-0 flex-1 flex-col overflow-y-auto px-1">
          {view === 'top' && topNav ? (
            <nav className="flex flex-col gap-0.5" aria-label="전역 메뉴">
              {topNav.map((item) => (
                <NavLinkOrButton
                  key={item.id}
                  /* 갈래의 메뉴를 펼쳐 보이는 단추일 때는 링크가 아니다 */
                  href={item.nav ? undefined : item.href}
                  active={item.id === activeTopId}
                  onSelect={() => (item.nav ? setView(item.id) : select(item.id, item.href))}
                  className="h-control-lg flex w-full items-center rounded-md px-3 text-left text-label-2-medium"
                >
                  {item.label}
                  {item.nav && <ChevronRight className="text-muted-foreground ml-auto size-4" aria-hidden />}
                </NavLinkOrButton>
              ))}
            </nav>
          ) : (
            <nav className="flex flex-col gap-0.5" aria-label={browsedLabel}>
              <NavList
                nav={browsedNav}
                activeId={activeId}
                openGroups={openGroups}
                onToggleGroup={onToggleGroup}
                onSelect={select}
              />
            </nav>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}

/*
 * href가 있으면 링크(a), 없으면 button. 링크를 그냥 누르면 주소로 가지 않고
 * onSelect를 불러 화면이 라우터로 옮기게 한다. 새 탭으로 여는 누름은 브라우저에 맡긴다.
 */
function NavLinkOrButton({
  href,
  active,
  onSelect,
  onClick,
  className,
  children,
  ...props
}: {
  href?: string
  active: boolean
  onSelect: () => void
  className?: string
  children: React.ReactNode
} & Omit<React.HTMLAttributes<HTMLElement>, 'onSelect' | 'className' | 'children'>) {
  const classes = cn(
    'transition-colors outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-2',
    active ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
    className,
  )
  if (href) {
    return (
      <a
        {...props}
        href={href}
        aria-current={active ? 'page' : undefined}
        onClick={(event) => {
          onClick?.(event)
          if (!isPlainClick(event)) return
          event.preventDefault()
          onSelect()
        }}
        className={classes}
      >
        {children}
      </a>
    )
  }
  return (
    <button
      {...props}
      type="button"
      aria-current={active ? 'page' : undefined}
      onClick={(event) => {
        onClick?.(event)
        onSelect()
      }}
      className={classes}
    >
      {children}
    </button>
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
  onSelect: (id: string, href?: string) => void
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
      <NavItemWithChildren key={entry.id} item={entry} activeId={activeId} onSelect={onSelect} />
    ),
  )
}

/* 항목과, 있으면 그 아래 한 칸 들인 하위 항목 */
function NavItemWithChildren({
  item,
  activeId,
  onSelect,
}: {
  item: AppShellNavItem
  activeId?: string
  onSelect: (id: string, href?: string) => void
}) {
  return (
    <>
      <NavButton item={item} active={item.id === activeId} onClick={() => onSelect(item.id, item.href)} />
      {item.children && item.children.length > 0 && (
        <div data-slot="app-shell-nav-children" className="flex flex-col gap-0.5 pl-3">
          {item.children.map((child) => (
            <NavButton
              key={child.id}
              item={child}
              active={child.id === activeId}
              onClick={() => onSelect(child.id, child.href)}
            />
          ))}
        </div>
      )}
    </>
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
  onSelect: (id: string, href?: string) => void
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
            <NavItemWithChildren key={item.id} item={item} activeId={activeId} onSelect={onSelect} />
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
        <NavLinkOrButton
          href={item.href}
          active={active}
          onSelect={onClick}
          className="flex w-full min-w-0 items-center gap-2 rounded-md px-3 py-2 text-left text-label-2-medium"
        >
          {Icon && <Icon className="size-4 shrink-0" />}
          {label}
          {item.badge && <span className="ml-auto flex shrink-0 items-center">{item.badge}</span>}
        </NavLinkOrButton>
      )}
    </TruncatedNavLabel>
  )
}
