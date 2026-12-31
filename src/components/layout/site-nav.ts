import type { ReactNode } from 'react'
import type { AppShellNavEntry, AppShellNavItem, AppShellTopNavItem } from '@/components/ui/app-shell'
import type { DocLink, NavSection } from '@/components/layout/nav-config'
import { isGroup, sections } from '@/components/layout/nav-config'

/*
 * nav-config의 섹션과 문서를 App Shell 메뉴로 옮긴다. 문서의 id와 href는 모두
 * 그 문서의 경로다. 그래서 지금 경로가 곧 activeId가 되고, 메뉴를 누르면 받은
 * href로 이동하면 된다. LNB 묶음(Components의 분류)은 접고 펴는 App Shell 묶음이
 * 되고, 묶음 이름이 곧 묶음 id다. 하위 문서(Color 아래 Color Role, Palette)는
 * 접지 않는 하위 항목이 된다.
 */

/** 문서 하나에 붙일 표시. 새로 바뀐 문서의 점처럼 */
export type DocBadge = (doc: DocLink) => ReactNode

function toItem(doc: DocLink, badge?: DocBadge): AppShellNavItem {
  return {
    id: doc.to,
    label: doc.label,
    href: doc.to,
    badge: badge?.(doc) || undefined,
    children: doc.children?.map((child) => toItem(child, badge)),
  }
}

/** 한 섹션의 LNB 목록을 App Shell 메뉴로 */
export function sectionShellNav(section: NavSection, badge?: DocBadge): AppShellNavEntry[] {
  return section.items.map((item) =>
    isGroup(item)
      ? { id: item.label, label: item.label, items: item.items.map((doc) => toItem(doc, badge)) }
      : toItem(item, badge),
  )
}

/**
 * GNB의 섹션 목록. 좁은 화면 메뉴 서랍이 다른 섹션의 문서 목록을 이동 없이
 * 미리 펼쳐 보이도록 섹션마다 메뉴를 함께 싣는다. 문서가 Overview 하나뿐인
 * 섹션(Updates)은 펼칠 목록이 없으므로 싣지 않는다. 서랍에서 누르면 바로 간다.
 */
export function siteTopNav(badgeFor?: (section: NavSection) => DocBadge | undefined): AppShellTopNavItem[] {
  return sections.map((section) => ({
    id: section.id,
    label: section.label,
    href: section.to,
    nav: section.items.length > 1 ? sectionShellNav(section, badgeFor?.(section)) : undefined,
  }))
}
