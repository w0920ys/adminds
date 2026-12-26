import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { AppShell } from '@/components/ui/app-shell'
import { Item, ItemContent, ItemTitle } from '@/components/ui/item'

/**
 * App Shell의 첫 포커스 자리는 본문으로 건너뛰기 링크다. 메뉴가 길어도 Tab 한 번으로
 * 본문에 닿아야 한다(WCAG 2.4.1). 두 배치 모두 링크가 main을 가리키고, main은 스크립트로
 * 포커스를 받을 수 있어야 한다.
 */
const NAV = [{ id: 'orders', label: '주문 관리' }]

function skipTarget(markup: string): { href: string | undefined; mainId: string | undefined; mainTabIndex: string | undefined } {
  const href = markup.match(/<a[^>]*data-slot="app-shell-skip-link"[^>]*>|<a[^>]*href="#([^"]+)"[^>]*data-slot="app-shell-skip-link"/)?.[0]?.match(/href="#([^"]+)"/)?.[1]
  const main = markup.match(/<main[^>]*>/)?.[0] ?? ''
  return { href, mainId: main.match(/id="([^"]+)"/)?.[1], mainTabIndex: main.match(/tabindex="([^"]+)"/i)?.[1] }
}

describe('App Shell 본문으로 건너뛰기', () => {
  for (const layout of ['sidebar', 'header'] as const) {
    it(`${layout} 배치에서 링크가 셸의 첫 포커스 자리이고 main을 가리킨다`, () => {
      const markup = renderToStaticMarkup(
        <AppShell layout={layout} brand="쏠북 어드민" nav={NAV} activeId="orders">
          본문
        </AppShell>,
      )
      const firstFocusable = markup.match(/<(a|button|input)\b[^>]*>/)?.[0] ?? ''
      expect(firstFocusable).toContain('data-slot="app-shell-skip-link"')
      expect(markup).toContain('본문으로 건너뛰기')
      const { href, mainId, mainTabIndex } = skipTarget(markup)
      expect(href).toBeDefined()
      expect(href).toBe(mainId)
      expect(mainTabIndex).toBe('-1')
    })
  }
})

describe('Item을 button으로 그릴 때', () => {
  it('글자를 왼쪽에 둔다', () => {
    const markup = renderToStaticMarkup(
      <Item asChild size="sm">
        <button type="button">
          <ItemContent>
            <ItemTitle>주문/유저</ItemTitle>
          </ItemContent>
        </button>
      </Item>,
    )
    expect(markup).toMatch(/<button[^>]*class="[^"]*\btext-left\b/)
  })
})
