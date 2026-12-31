import { SearchX } from 'lucide-react'
import { Link } from 'react-router'
import { useSearch } from '@/components/layout/search-context'
import { Button } from '@/components/ui/button'
import {
  EmptyState,
  EmptyStateAction,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'

/**
 * 찾지 못한 자리. 쓰이는 곳은 둘뿐이다. 없는 주소(404)와, 문서는 있는데
 * registry나 patterns에서 그 메타를 찾지 못한 경우다.
 *
 * adminds Empty State의 no-results를 쓴다. 실패가 아니라 찾지 못한 것이라
 * 경고 색을 쓰지 않는다(Patterns의 Empty and error). 무엇을 찾지 못했는지는
 * title이 말하고, 여기서는 빠져나갈 길 둘을 준다. 이름을 알면 검색으로,
 * 모르면 Components 목록으로 간다. 좁은 화면에서는 LNB가 서랍으로 접혀
 * 왼쪽 목록을 가리킬 수 없으므로 버튼으로 길을 연다.
 *
 * 화면의 제목 요소는 h1이어야 해서 숨긴 h1을 두고, 보이는 제목 글은 스크린리더가
 * 두 번 읽지 않게 가린다. EmptyStateTitle은 문단(p)이다.
 */
export function Placeholder({ title }: { title: string }) {
  const { openSearch } = useSearch()
  return (
    <EmptyState variant="no-results" className="min-h-80 justify-center">
      <h1 className="sr-only">{title}</h1>
      <EmptyStateIcon>
        <SearchX aria-hidden />
      </EmptyStateIcon>
      <EmptyStateTitle aria-hidden>{title}</EmptyStateTitle>
      <EmptyStateDescription>
        주소가 바뀌었거나 지워진 문서예요. 이름을 알면 검색하고, 모르면 Components 목록에서 골라요.
      </EmptyStateDescription>
      <EmptyStateAction>
        <Button onClick={openSearch}>문서 검색</Button>
        <Button asChild variant="outline">
          <Link to="/components">Components 보기</Link>
        </Button>
      </EmptyStateAction>
    </EmptyState>
  )
}
