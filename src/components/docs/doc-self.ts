import { createContext } from 'react'

/** 지금 문서의 컴포넌트 id. 자기 문서로 가는 링크를 만들지 않으려고 문서가 알려 준다 */
export const DocSelfContext = createContext<string | undefined>(undefined)
