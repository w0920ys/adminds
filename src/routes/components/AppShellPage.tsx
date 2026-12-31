import { useState } from 'react'
import type { ReactNode } from 'react'
import { Calculator, ClipboardCheck, LayoutDashboard, Settings, ShoppingCart, Ticket, Users } from 'lucide-react'
import { ComponentPage } from '@/components/docs/ComponentPage'
import type { RenderOptions } from '@/components/docs/PropertyBlock'
import {
  AppShell,
  isAppShellNavGroup,
  type AppShellNavEntry,
  type AppShellNavItem,
  type AppShellTopNavItem,
} from '@/components/ui/app-shell'
import { Button } from '@/components/ui/button'
import { getComponent } from '@/data/registry'
import { cn } from '@/lib/utils'
import { Placeholder } from '@/routes/Placeholder'

const NAV_ITEMS: AppShellNavItem[] = [
  { id: 'dashboard', label: '대시보드', icon: LayoutDashboard },
  { id: 'users', label: '사용자', icon: Users },
  { id: 'orders', label: '주문', icon: ShoppingCart },
  { id: 'settings', label: '설정', icon: Settings },
]

/* 사이드바 스크롤을 실제로 보여주려면 항목이 넉넉히 많아야 한다 */
const MANY_NAV_ITEMS: AppShellNavItem[] = [
  { id: 'dashboard', label: '대시보드', icon: LayoutDashboard },
  { id: 'users', label: '사용자', icon: Users },
  { id: 'orders', label: '주문', icon: ShoppingCart },
  { id: 'products', label: '상품' },
  { id: 'coupons', label: '쿠폰' },
  { id: 'reviews', label: '리뷰' },
  { id: 'notices', label: '공지' },
  { id: 'inquiries', label: '문의' },
  { id: 'reports', label: '리포트' },
  { id: 'settings', label: '설정', icon: Settings },
]

/*
 * 어드민 메뉴처럼 묶음과 긴 이름이 섞인 목록. 묶음 밖 항목(대시보드)과 묶음이
 * 한 배열에 함께 들어간다. 지금 화면은 '정산 관리' 묶음 안이라 그 묶음이
 * 펼친 채 시작한다.
 */
const GROUPED_NAV: AppShellNavEntry[] = [
  { id: 'dashboard', label: '대시보드', icon: LayoutDashboard },
  {
    id: 'order-user',
    label: '주문/유저',
    items: [
      { id: 'orders', label: '주문 관리', icon: ShoppingCart },
      { id: 'users', label: '유저 관리', icon: Users },
      { id: 'user-membership', label: '유저 이용권 보유 관리', icon: Ticket },
    ],
  },
  {
    id: 'expert',
    label: '엑스퍼트 관리',
    items: [
      { id: 'expert-quality-en', label: '엑스퍼트 영어 문항 품질 점검 대상 관리', icon: ClipboardCheck },
      { id: 'expert-quality-ko', label: '엑스퍼트 국어 문항 품질 점검 대상 관리' },
      { id: 'expert-words', label: '엑스퍼트 영어 단어 관리' },
    ],
  },
  {
    id: 'settlement',
    label: '정산 관리',
    items: [
      { id: 'settlement-history', label: '정산 내역 조회' },
      { id: 'expert-settlement', label: '엑스퍼트 정산 관리', icon: Calculator },
      { id: 'settlement-errors', label: '정산 에러 관리' },
    ],
  },
  { id: 'settings', label: '설정', icon: Settings },
]

/*
 * 링크 항목, 이름 끝 표시, 접지 않는 하위 항목. href가 있으면 a로 그려지지만
 * 그냥 누르면 onNavigate만 불러 데모 상자 안에서만 바뀐다.
 */
const NEW_DOT = (
  <span className="inline-flex items-center">
    <span aria-hidden className="bg-info size-1.5 rounded-full" />
    <span className="sr-only">새 소식</span>
  </span>
)
const LINK_NAV: AppShellNavItem[] = [
  { id: 'dashboard', label: '대시보드', icon: LayoutDashboard, href: '#dashboard' },
  {
    id: 'orders',
    label: '주문 관리',
    icon: ShoppingCart,
    href: '#orders',
    badge: NEW_DOT,
    children: [
      { id: 'refunds', label: '환불 요청', href: '#refunds', badge: NEW_DOT },
      { id: 'exchanges', label: '교환 요청', href: '#exchanges' },
    ],
  },
  { id: 'settings', label: '설정', icon: Settings, href: '#settings' },
]

/* 묶음 없이 긴 이름만 섞인 평평한 목록 */
const LONG_LABEL_NAV: AppShellNavItem[] = [
  { id: 'dashboard', label: '대시보드', icon: LayoutDashboard },
  { id: 'expert-quality-en', label: '엑스퍼트 영어 문항 품질 점검 대상 관리', icon: ClipboardCheck },
  { id: 'expert-outer', label: '엑스퍼트 영어 외부지문 리스트' },
  { id: 'category-bulk', label: '에디션 카테고리 일괄 업데이트' },
  { id: 'settings', label: '설정', icon: Settings },
]

/*
 * header 배치의 큰 갈래. 갈래마다 왼쪽 메뉴가 따로 있고, 위 바에서 갈래를 고르면
 * 왼쪽 메뉴가 그 갈래의 것으로 바뀐다. 운영 갈래는 묶음을 섞어 접고 펴기를 보인다.
 */
const TOP_NAV: AppShellTopNavItem[] = [
  {
    id: 'operations',
    label: '운영',
    nav: [
      { id: 'dashboard', label: '대시보드', icon: LayoutDashboard },
      {
        id: 'order-user',
        label: '주문/유저',
        items: [
          { id: 'orders', label: '주문 관리', icon: ShoppingCart },
          { id: 'users', label: '유저 관리', icon: Users },
        ],
      },
      {
        id: 'settlement',
        label: '정산 관리',
        items: [
          { id: 'settlement-history', label: '정산 내역 조회' },
          { id: 'expert-settlement', label: '엑스퍼트 정산 관리', icon: Calculator },
        ],
      },
    ],
  },
  {
    id: 'content',
    label: '콘텐츠',
    nav: [
      { id: 'coupons', label: '쿠폰', icon: Ticket },
      { id: 'notices', label: '공지' },
      { id: 'reviews', label: '리뷰' },
    ],
  },
  {
    id: 'system',
    label: '설정',
    nav: [{ id: 'settings', label: '설정', icon: Settings }],
  },
]

/* aside 칸에 두는 목차 자리. 데모 본문에는 제목 요소가 없어 목록을 직접 적는다 */
function DemoAside() {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-muted-foreground text-caption-1-regular">Contents</p>
      {['요약', '주문 목록', '처리 기록'].map((item, i) => (
        <p
          key={item}
          className={cn(
            'border-l py-1 pl-3 text-label-2-medium',
            i === 0 ? 'border-foreground text-foreground' : 'text-muted-foreground',
          )}
        >
          {item}
        </p>
      ))}
    </div>
  )
}

/*
 * header 배치 데모. 실제 화면에서는 className을 비워 화면 높이(h-svh)를 채운다.
 * 여기서는 h-[420px]로 덮어 문서 안 한 상자에 가둔다.
 */
function HeaderLayoutDemo({ withAside = false }: { withAside?: boolean }) {
  const [activeTopId, setActiveTopId] = useState('operations')
  const [activeId, setActiveId] = useState('expert-settlement')
  const top = TOP_NAV.find((item) => item.id === activeTopId) ?? TOP_NAV[0]
  const nav = top.nav ?? []
  const activeLabel = findLabel(nav, activeId) ?? top.label

  return (
    <AppShell
      layout="header"
      brand={<span className="whitespace-nowrap">adminds</span>}
      topNav={TOP_NAV}
      activeTopId={activeTopId}
      nav={nav}
      navLabel={top.label}
      activeId={activeId}
      onNavigate={(id) => {
        const nextTop = TOP_NAV.find((item) => item.id === id)
        if (nextTop) {
          setActiveTopId(nextTop.id)
          const first = nextTop.nav?.find((entry) => !isAppShellNavGroup(entry))
          setActiveId(first?.id ?? '')
          return
        }
        setActiveId(id)
      }}
      actions={
        <Button variant="ghost" size="sm">
          로그아웃
        </Button>
      }
      aside={withAside ? <DemoAside /> : undefined}
      className="h-[420px] w-full overflow-hidden rounded-lg border"
    >
      <DemoContent label={activeLabel} compact />
    </AppShell>
  )
}

/* 묶음 안까지 훑어 지금 항목의 이름을 찾는다 */
function findLabel(nav: readonly AppShellNavEntry[], id: string | undefined): string | undefined {
  for (const entry of nav) {
    if (entry.id === id && !isAppShellNavGroup(entry)) return entry.label
    if (isAppShellNavGroup(entry)) {
      const found = entry.items.find((item) => item.id === id)
      if (found) return found.label
    }
  }
  return undefined
}

function DemoContent({ label, compact = false }: { label: string; compact?: boolean }) {
  /*
   * Usage·Cases는 ExampleList가 grid-cols-2로 강제로 반씩 나눠 main이
   * 실제로 150px 안팎까지 좁아진다(sidebar는 md:w-56로 shrink-0이라
   * 줄지 않고 main만 줄어든다). 그 폭에서 6문단짜리 본문을 그대로
   * 두면 문단마다 여러 줄로 잘게 접혀 상자가 과하게 길어진다 —
   * compact는 한 줄짜리 안내문 하나로 줄여 좁은 폭에서도 자연스럽게
   * 보이게 한다. 더 넓은 Playground·Properties에서는 기본값(전체
   * 문단)을 그대로 쓴다.
   */
  return (
    <div className="flex flex-col gap-4 p-6">
      {/*
       * h2/h3가 아니라 div다 — 이 페이지의 TableOfContents는 main 안의
       * 모든 h2·h3를 훑어 목차로 삼는다(assignHeadingIds). 진짜 제목처럼
       * 보이는 이 데모 헤딩을 h2로 두면 Playground·Properties·Usage·Cases에
       * 찍힌 인스턴스 수만큼 "대시보드"가 목차에 반복해서 끼어든다.
       */}
      <div className="text-heading-2-semibold">{label}</div>
      {compact ? (
        <p className="text-muted-foreground text-body-3-regular">{label} 화면의 본문이 이 안에서 스크롤돼요.</p>
      ) : (
        Array.from({ length: 6 }).map((_, i) => (
          <p key={i} className="text-muted-foreground text-body-3-regular">
            {label} 화면의 본문 {i + 1}번째 문단이에요. 사이드바에서 다른 항목을 눌러도 이 영역만
            스크롤되고 사이드바는 그대로 남아요.
          </p>
        ))
      )}
    </div>
  )
}

/*
 * 원본엔 없는 className 확장 포인트(app-shell.tsx 참고)로 md:h-svh를
 * 고정 높이로 덮어써 문서 페이지의 한 상자 안에 가둔다 — 실제
 * 화면에서는 이 prop을 비워 두고 뷰포트 전체를 채운다.
 */
function AppShellDemo({
  nav = NAV_ITEMS,
  initialActiveId,
  withActions = false,
  compact = false,
  briefContent = false,
}: {
  nav?: AppShellNavEntry[]
  initialActiveId?: string
  withActions?: boolean
  compact?: boolean
  /* 높이는 그대로 두고 본문만 한 줄로 줄인다. 묶음이 펼쳐진 메뉴는 220px 상자에 다 들지 않는다 */
  briefContent?: boolean
}) {
  const [activeId, setActiveId] = useState(initialActiveId ?? nav[0]?.id)
  const activeLabel = findLabel(nav, activeId) ?? '대시보드'

  return (
    <AppShell
      /*
       * whitespace-nowrap을 브랜드 슬롯 자체에 둔다 — brand는 셸이
       * 알지 못하는 opaque ReactNode라, 모바일 헤더에서 햄버거·actions와
       * 한 줄을 다툴 만큼 좁아지면 공백 없는 한글 문자열이 글자 단위로
       * 줄바뀜된다(MetricCard의 값 줄바꿈과 같은 종류의 함정). 이 슬롯을
       * 채우는 쪽이 직접 막아야 한다.
       */
      brand={<span className="whitespace-nowrap">adminds</span>}
      nav={nav}
      activeId={activeId}
      onNavigate={setActiveId}
      actions={
        withActions ? (
          <Button variant="ghost" size="sm" className="w-full justify-start">
            로그아웃
          </Button>
        ) : undefined
      }
      className={cn('overflow-hidden rounded-lg border', compact ? 'md:h-[220px]' : 'md:h-[420px]')}
    >
      <DemoContent label={activeLabel} compact={compact || briefContent} />
    </AppShell>
  )
}

function render(options: RenderOptions) {
  if (options.layout === 'header') {
    /*
     * aside는 xl 화면 폭에서 보이는데, 데모 상자는 화면보다 훨씬 좁아 본문 칸이
     * 사라진다. 데모에서는 aside를 빼고, 목차 자리는 이 문서 사이트의 틀이 보인다.
     */
    return <HeaderLayoutDemo />
  }
  const nav = options.nav === 'empty' ? [] : options.nav === 'grouped' ? GROUPED_NAV : NAV_ITEMS
  return (
    <AppShellDemo
      nav={nav}
      initialActiveId={options.nav === 'grouped' ? 'expert-settlement' : undefined}
      withActions={options.actions === 'shown'}
    />
  )
}

function renderExample(exampleId: string): ReactNode {
  switch (exampleId) {
    case 'admin-dashboard-shell':
      return <AppShellDemo withActions compact />

    case 'no-nav':
      return <AppShellDemo nav={[]} withActions compact />

    case 'many-nav-items':
      return <AppShellDemo nav={MANY_NAV_ITEMS} compact />

    case 'grouped-nav':
      return <AppShellDemo nav={GROUPED_NAV} initialActiveId="expert-settlement" briefContent />

    /* 반 폭 칸에서는 왼쪽 메뉴만으로 본문이 사라져서 이 예시는 두 칸을 다 쓴다(wide) */
    case 'docs-site-shell':
      return <HeaderLayoutDemo withAside />

    case 'links-and-badges':
      return <AppShellDemo nav={LINK_NAV} initialActiveId="refunds" briefContent />

    case 'long-labels':
      return <AppShellDemo nav={LONG_LABEL_NAV} initialActiveId="expert-quality-en" briefContent />

    default:
      return null
  }
}

export function AppShellPage() {
  const meta = getComponent('app-shell')
  if (!meta) return <Placeholder title="App Shell 메타를 찾을 수 없어요" />

  return (
    <ComponentPage
      meta={meta}
      render={render}
      preview={render({ layout: 'sidebar', nav: 'with-items', actions: 'hidden' })}
      renderExample={renderExample}
    />
  )
}
