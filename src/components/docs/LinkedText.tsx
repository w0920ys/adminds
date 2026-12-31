import { useContext } from 'react'
import { Link } from 'react-router'
import { DocSelfContext } from '@/components/docs/doc-self'
import { linkComponentNames } from '@/lib/component-links'

/*
 * 문서 글 한 덩이(한 문단). 안에 나오는 컴포넌트 이름을 처음 한 번만 그 문서로 잇는다.
 * 누를 수 있는 요소(버튼) 안의 글에는 쓰지 않는다. 링크가 버튼 안에 들어가면 안 된다.
 */
export function LinkedText({ text }: { text: string }) {
  const selfId = useContext(DocSelfContext)
  return (
    <>
      {linkComponentNames(text, selfId).map((part, index) =>
        part.id ? (
          <Link key={index} to={`/components/${part.id}`} className="underline underline-offset-2">
            {part.text}
          </Link>
        ) : (
          part.text
        ),
      )}
    </>
  )
}
