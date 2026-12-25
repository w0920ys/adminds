import { describe, expect, it } from 'vitest'
import { findAppShellNavGroupId, isAppShellNavGroup } from '@/components/ui/app-shell'
import { findSection, flattenDocs } from '@/components/layout/nav-config'
import { sectionShellNav, siteTopNav } from '@/components/layout/site-nav'

describe('sectionShellNav', () => {
  it('Components의 분류는 접고 펴는 묶음이 되고 61개 문서가 모두 들어간다', () => {
    const section = findSection('/components/button')
    const nav = sectionShellNav(section)
    const groups = nav.filter(isAppShellNavGroup)
    expect(groups.length).toBeGreaterThan(0)
    const ids = groups.flatMap((group) => group.items.map((item) => item.id))
    expect(ids).toContain('/components/button')
    expect(ids.length + nav.filter((entry) => !isAppShellNavGroup(entry)).length).toBe(flattenDocs(section.items).length)
  })

  it('지금 문서의 경로로 그 문서가 든 묶음을 찾는다', () => {
    const nav = sectionShellNav(findSection('/components/tooltip'))
    expect(findAppShellNavGroupId(nav, '/components/tooltip')).toBe('Feedback')
  })

  it('하위 문서는 부모 항목의 children이 되고, 묶음 밖이라 묶음을 찾지 않는다', () => {
    const nav = sectionShellNav(findSection('/foundations/color'))
    const color = nav.find((entry) => entry.id === '/foundations/color')
    expect(color && !isAppShellNavGroup(color) ? color.children?.map((child) => child.id) : []).toEqual([
      '/foundations/color-role',
      '/foundations/palette',
    ])
    expect(findAppShellNavGroupId(nav, '/foundations/color-role')).toBeUndefined()
  })

  it('id와 href는 문서 경로다', () => {
    const [overview] = sectionShellNav(findSection('/patterns'))
    expect(overview).toMatchObject({ id: '/patterns', href: '/patterns', label: 'Overview' })
  })

  it('표시를 돌려주는 문서에만 badge가 붙는다', () => {
    const nav = sectionShellNav(findSection('/patterns'), (doc) => (doc.to === '/patterns/list' ? 'dot' : null))
    expect(nav.find((entry) => entry.id === '/patterns/list')).toMatchObject({ badge: 'dot' })
    expect(nav.find((entry) => entry.id === '/patterns')).toMatchObject({ badge: undefined })
  })
})

describe('siteTopNav', () => {
  it('섹션마다 하나씩, 경로로 가고, 문서가 하나뿐인 섹션은 메뉴를 싣지 않는다', () => {
    const top = siteTopNav()
    expect(top.map((item) => item.href)).toEqual(['/', '/foundations', '/components', '/patterns', '/updates'])
    expect(top.find((item) => item.id === 'updates')?.nav).toBeUndefined()
    expect(top.find((item) => item.id === 'components')?.nav?.length).toBeGreaterThan(0)
  })
})
