import * as React from 'react'
import { SearchContext } from '@/components/layout/search-context'
import { SearchDialog } from '@/components/layout/SearchDialog'

/* 검색 상자와 열림 상태, ⌘K를 든다. 여는 함수는 useSearch로 꺼내 쓴다 */
export function SearchProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  const value = React.useMemo(() => ({ openSearch: () => setOpen(true) }), [])

  /* ⌘K로 연다. 사용자가 이미 어딘가에 쓰고 있으면 가로채지 않는다 */
  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'k' || !(event.metaKey || event.ctrlKey)) return
      const target = event.target as HTMLElement | null
      if (target?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target?.tagName ?? '')) return
      event.preventDefault()
      setOpen(true)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <SearchContext.Provider value={value}>
      {children}
      <SearchDialog open={open} onOpenChange={setOpen} />
    </SearchContext.Provider>
  )
}
