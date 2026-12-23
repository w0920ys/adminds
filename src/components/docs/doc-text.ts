import { createContext, useContext } from 'react'

/*
 * 문서 블록이 Text Style을 쓰는가. Text Style은 한 문서(Button)에서 먼저
 * 확인하고 다른 문서로 넓히기로 했다. 여러 문서가 함께 쓰는 문서 블록
 * (Anatomy, PropertyBlock, Playground 등)은 이 값을 보고 Text Style을 쓸지
 * 정한다. 모든 문서로 넓히면 이 스위치와 꺼진 쪽 갈래를 함께 지운다.
 */
export const DocTextStylesContext = createContext(false)

export function useDocTextStyles(): boolean {
  return useContext(DocTextStylesContext)
}
