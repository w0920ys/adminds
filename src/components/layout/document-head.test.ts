import { describe, expect, it } from 'vitest'
import { documentDescription, documentTitle } from '@/components/layout/document-head'
import { docOrder } from '@/components/layout/nav-config'

describe('문서 탭 제목과 설명', () => {
  it('첫 화면은 사이트 이름과 부제를 쓴다', () => {
    expect(documentTitle('/')).toBe('adminds | 어드민 디자인 시스템')
  })

  it('문서는 문서 이름 뒤에 사이트 이름을 붙인다', () => {
    expect(documentTitle('/components/button')).toBe('Button | adminds')
    expect(documentTitle('/foundations/typography')).toBe('Typography | adminds')
  })

  it('섹션의 Overview는 섹션 이름을 쓴다', () => {
    expect(documentTitle('/components')).toBe('Components | adminds')
  })

  it('모든 문서가 비지 않은 설명을 갖는다', () => {
    const empty = docOrder.filter((doc) => !documentDescription(doc.to)).map((doc) => doc.to)
    expect(empty).toEqual([])
  })

  it('컴포넌트 문서는 컴포넌트 목적 문장을 설명으로 쓴다', () => {
    expect(documentDescription('/components/button')).toContain('동작')
  })
})
