import { useEffect, useMemo } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router'
import { DocFooterNav } from '@/components/layout/DocFooterNav'
import { documentDescription, documentTitle } from '@/components/layout/document-head'
import type { NavSection } from '@/components/layout/nav-config'
import { findSection, UPDATE_DOT_SECTION_IDS } from '@/components/layout/nav-config'
import { SearchProvider } from '@/components/layout/SearchProvider'
import { SiteActions, SiteBrand } from '@/components/layout/SiteHeader'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { sectionShellNav, siteTopNav, type DocBadge } from '@/components/layout/site-nav'
import { TableOfContents, TocProvider } from '@/components/layout/TableOfContents'
import { UpdateDot } from '@/components/layout/UpdateDot'
import { AppShell } from '@/components/ui/app-shell'
import { ToastProvider, ToastViewport } from '@/components/ui/toast'
import { TooltipProvider } from '@/components/ui/tooltip'
import { currentRelease } from '@/data/releases'
import { isUpdatedInRelease } from '@/lib/freshness'
import { scrollRoot } from '@/lib/scroll'

/*
 * 아이콘 전용 버튼이 많은 어드민에서, 지연이 없으면 마우스가 스쳐 지나갈
 * 때마다 말풍선이 소음처럼 뜬다. 반대로 너무 길면 아이콘의 뜻을 몰라
 * 헤매는 시간이 길어진다. Radix 기본값(700ms)보다 짧은 300ms로 잡아
 * 무심코 지나가는 호버는 걸러내면서도 답을 오래 기다리게 하지 않는다.
 */
const TOOLTIP_DELAY_MS = 300

/*
 * Toast 한 줄(대략 20자 안팎)을 읽고, 되돌리기가 있으면 그것까지 누를
 * 여유를 준다. Radix 기본값과 같은 5000ms를 그대로 쓴다 — 이 값을
 * 새로 정할 근거가 이 시스템에는 없고, 짧은 문장 하나를 읽기에
 * 부족하지도 넘치지도 않는다.
 */
const TOAST_DURATION_MS = 5000

/*
 * 이번 릴리스에서 바뀐 문서에 붙이는 점. 세 섹션(foundations, components, patterns)에서만
 * 보인다. 나머지 섹션은 점을 붙이지 않는다.
 */
function updateDotFor(section: NavSection): DocBadge | undefined {
  if (!UPDATE_DOT_SECTION_IDS.has(section.id)) return undefined
  return (doc) => (isUpdatedInRelease(doc.updatedAt, currentRelease.publishedAt) ? <UpdateDot /> : null)
}

/*
 * 이 문서 사이트의 틀. adminds App Shell의 header 배치를 그대로 쓴다. 위 바에
 * 로고, 섹션, 검색과 테마 전환을 두고, 왼쪽에는 지금 섹션의 문서 목록을, 오른쪽
 * aside에는 목차를 둔다. 좁은 화면의 메뉴 서랍과 섹션 미리보기도 App Shell이 맡는다.
 */
export function SiteLayout() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const section = findSection(pathname)
  const topNav = useMemo(() => siteTopNav(updateDotFor), [])
  const nav = useMemo(() => sectionShellNav(section, updateDotFor(section)), [section])

  /*
   * 이 화면은 셸이 화면 높이에 고정되고 main만 스크롤한다. 문서는 스크롤 면이 아니다.
   * 주소에 해시가 있으면 브라우저가 제목에 id가 붙는 순간 뒤늦게 문서를 굴려
   * 헤더를 밀어내는데, 사용자 문서 스크롤은 막혀 있어 되돌아오지 못한다.
   * 시점을 맞추는 대신 규칙을 지킨다 — 문서가 굴러가면 되돌린다.
   *
   * main이 relative를 갖게 된 뒤로는 문서에 굴릴 여지 자체가 없다. 여덟 문서에서
   * html의 scrollHeight가 화면 높이와 같음을 확인했다. 그래도 이 감시는 남긴다 —
   * 잘리지 않고 새어 나가는 요소가 다시 생기면 그때 헤더가 밀려나기 때문이다.
   */
  useEffect(() => {
    const keepDocumentStill = () => {
      if (window.scrollY !== 0) window.scrollTo(0, 0)
    }
    window.addEventListener('scroll', keepDocumentStill, { passive: true })
    return () => window.removeEventListener('scroll', keepDocumentStill)
  }, [])

  /* 문서마다 탭 제목과 설명 메타 태그를 바꾼다. 링크 미리보기와 방문 기록에서 문서를 가르려는 것이다 */
  useEffect(() => {
    document.title = documentTitle(pathname)
    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!description) {
      description = document.createElement('meta')
      description.name = 'description'
      document.head.appendChild(description)
    }
    description.content = documentDescription(pathname)
  }, [pathname])

  useEffect(() => {
    /*
     * 다른 문서로 옮겨도 앞 문서에서 내려간 만큼이 남아 중간에서 시작한다.
     * 주소가 절을 가리키면 목차가 그 자리로 옮기므로 여기서는 손대지 않는다.
     */
    if (window.location.hash) return
    const root = scrollRoot()
    if (root) root.scrollTop = 0
  }, [pathname])

  return (
    <TooltipProvider delayDuration={TOOLTIP_DELAY_MS}>
      <ToastProvider duration={TOAST_DURATION_MS}>
        <SearchProvider>
          <TocProvider>
            <AppShell
              layout="header"
              brand={<SiteBrand />}
              topNav={topNav}
              activeTopId={section.id}
              nav={nav}
              navLabel={section.label}
              activeId={pathname}
              onNavigate={(id, href) => navigate(href ?? id)}
              actions={<SiteActions />}
              aside={<TableOfContents />}
              /* 셸이 svh로 높이를 잡는다. 주소창이 줄어드는 모바일에서도 위 바가 밀리지 않게 dvh로 덮는다 */
              className="h-dvh"
            >
              <Outlet />
              <DocFooterNav />
              <SiteFooter />
            </AppShell>
          </TocProvider>
        </SearchProvider>
        <ToastViewport />
      </ToastProvider>
    </TooltipProvider>
  )
}
