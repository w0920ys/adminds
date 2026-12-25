import * as React from 'react'
import { Command, Moon, Search, Sun } from 'lucide-react'
import { Link } from 'react-router'
import { SearchDialog } from '@/components/layout/SearchDialog'
import { currentRelease } from '@/data/releases'
import { SITE_NAME, SITE_SUBTITLE } from '@/data/site'
import { useTheme } from '@/lib/theme'

/* App Shell 위 바의 로고 자리. 첫 화면으로 가는 링크다 */
export function SiteBrand() {
  return (
    <Link to="/" className="flex items-center gap-2 whitespace-nowrap">
      <span className="bg-primary text-primary-foreground grid size-6 place-items-center rounded-md">
        <Command size={14} strokeWidth={2.4} />
      </span>
      <span className="text-body-2-semibold">{SITE_NAME}</span>
      {/* 부제는 메뉴와 한 줄을 다투지 않는 넓은 화면에서만 보인다 */}
      <span className="text-muted-foreground text-caption-1-regular hidden lg:inline">{SITE_SUBTITLE}</span>
      <span className="text-muted-foreground text-caption-1-regular">{currentRelease.version}</span>
    </Link>
  )
}

/*
 * App Shell 위 바 오른쪽의 전역 동작. 검색과 테마 전환을 같은 모양(정사각형,
 * 테두리 없음, hover:bg-accent)으로 둔다. ⌘K는 키보드 단축키로 동작하고,
 * 그 힌트 글자는 버튼에 붙이지 않는다.
 *
 * 좁은 화면에서는 control-lg(40px)로 터치 영역을 넉넉히 준다. 데스크톱은
 * 마우스로 정확히 짚을 수 있어 32px로 둔다.
 */
export function SiteActions() {
  const { theme, toggle } = useTheme()
  const [searchOpen, setSearchOpen] = React.useState(false)

  /* ⌘K로 연다. 사용자가 이미 어딘가에 쓰고 있으면 가로채지 않는다 */
  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'k' || !(event.metaKey || event.ctrlKey)) return
      const target = event.target as HTMLElement | null
      if (target?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target?.tagName ?? '')) return
      event.preventDefault()
      setSearchOpen(true)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <>
      <button
        className="hover:bg-accent size-control-lg grid place-items-center rounded-md md:size-8"
        onClick={() => setSearchOpen(true)}
        aria-label="문서 검색 (⌘K)"
      >
        <Search size={17} aria-hidden />
      </button>
      <button
        className="hover:bg-accent size-control-lg grid place-items-center rounded-md md:size-8"
        onClick={toggle}
        aria-label={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
      >
        {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
      </button>
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  )
}
