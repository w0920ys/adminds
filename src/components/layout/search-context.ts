import * as React from 'react'

/*
 * 문서 검색을 여는 곳이 둘이다. 위 바의 검색 버튼(⌘K 포함)과, 찾지 못한 화면의
 * '문서 검색' 버튼이다. 둘이 같은 검색 상자를 열도록 열림 함수를 이 문맥으로 나눈다.
 * 상자와 열림 상태는 SearchProvider가 든다.
 */
export const SearchContext = React.createContext<{ openSearch: () => void }>({ openSearch: () => {} })

export function useSearch() {
  return React.useContext(SearchContext)
}
