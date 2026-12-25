import { findDoc, findSection } from '@/components/layout/nav-config'
import { components } from '@/data/registry'
import { SITE_NAME, SITE_SUBTITLE } from '@/data/site'

/*
 * 문서마다 바뀌는 브라우저 탭 제목과 설명 메타 태그. 탭을 여러 개 열거나 방문 기록,
 * 북마크, 링크 미리보기에서 문서를 가를 수 있게 한다.
 *
 * 탭 제목은 '문서 이름 | adminds'다. 각 섹션의 Overview는 이름만으로는 어느
 * 섹션인지 모르므로 섹션 이름을 쓴다. 첫 화면은 사이트 이름과 부제를 함께 쓴다.
 * 구분은 줄표 대신 세로선을 쓴다 — 문서 글의 기호 규칙과 같다.
 */
export function documentTitle(pathname: string): string {
  if (pathname === '/') return `${SITE_NAME} | ${SITE_SUBTITLE}`
  const doc = findDoc(pathname)
  if (!doc) return SITE_NAME
  const section = findSection(pathname)
  const name = pathname === section.to ? section.label : doc.label
  return `${name} | ${SITE_NAME}`
}

/** 설명은 nav-config의 summary를 쓰고, 없으면(컴포넌트 문서) 그 컴포넌트의 목적 문장을 쓴다 */
export function documentDescription(pathname: string): string {
  const doc = findDoc(pathname)
  if (doc?.summary) return doc.summary
  const id = pathname.startsWith('/components/') ? pathname.slice('/components/'.length) : undefined
  const meta = id ? components.find((component) => component.id === id) : undefined
  return meta?.purpose ?? `${SITE_NAME}, ${SITE_SUBTITLE}. 어드민 화면을 만드는 컴포넌트와 규칙을 모은 문서예요.`
}
