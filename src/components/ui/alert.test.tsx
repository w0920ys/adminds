import * as React from 'react'
import { Info } from 'lucide-react'
import { describe, expect, it } from 'vitest'
import { Alert, AlertAction, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { components } from '@/data/registry'

/**
 * Alert는 아이콘, 내용 칸, 오른쪽 끝 동작 자리를 스스로 짠다. 부르는 쪽은 감싸지 않고
 * 나열만 한다. 글자는 admin 밀도에 맞춰 14px(Body 3)이다.
 *
 * 테스트 환경에 DOM이 없어, Alert가 돌려주는 요소 트리를 바로 읽는다.
 */
type Element = React.ReactElement<{ className?: string; children?: React.ReactNode; 'data-slot'?: string }>

function shell(props: React.ComponentProps<typeof Alert>): Element {
  return Alert(props) as Element
}

/** 바깥 자리(alert-main, AlertAction)를 펼쳐 아이콘, 내용 칸, 동작 순서로 읽는다 */
function slots(root: Element): Element[] {
  const outer = React.Children.toArray(root.props.children) as Element[]
  return outer.flatMap((node) =>
    node.props['data-slot'] === 'alert-main' ? (React.Children.toArray(node.props.children) as Element[]) : [node],
  )
}

const slotName = (node: Element) => node.props['data-slot'] ?? (node.type === Info ? 'icon' : String(node.type))

describe('Alert 짜임', () => {
  it('아이콘과 내용 칸은 한 묶음이라 좁아도 떨어지지 않고, 동작만 그 묶음 밖에 선다', () => {
    const root = shell({
      children: [<Info key="i" aria-hidden />, <AlertTitle key="t">제목</AlertTitle>, <AlertAction key="a">동작</AlertAction>],
    })
    const outer = React.Children.toArray(root.props.children) as Element[]
    expect(outer[0].props['data-slot']).toBe('alert-main')
    expect(outer[0].props.className).toContain('basis-60')
    expect(outer[1].type).toBe(AlertAction)
  })

  it('첫 아이콘 뒤의 제목과 설명을 내용 칸 하나에 묶는다', () => {
    const root = shell({
      children: [<Info key="i" aria-hidden />, <AlertTitle key="t">사용 안내</AlertTitle>, <AlertDescription key="d">설명</AlertDescription>],
    })
    const parts = slots(root)
    expect(parts.map(slotName)).toEqual(['icon', 'alert-content'])
    const content = React.Children.toArray(parts[1].props.children) as Element[]
    expect(content.map((node) => node.type)).toEqual([AlertTitle, AlertDescription])
  })

  it('AlertAction은 어디에 적든 내용 칸 뒤 오른쪽 끝에 선다', () => {
    const root = shell({
      children: [
        <Info key="i" aria-hidden />,
        <AlertAction key="a">
          <button type="button">자세히 보기</button>
        </AlertAction>,
        <AlertTitle key="t">점검 안내</AlertTitle>,
      ],
    })
    const parts = slots(root)
    expect(parts.map((node) => (node.type === AlertAction ? 'alert-action' : slotName(node)))).toEqual(['icon', 'alert-content', 'alert-action'])
    const action = AlertAction({ children: null }) as Element
    expect(action.props.className).toContain('ml-auto')
  })

  it('아이콘이 없으면 내용 칸만 두고, 이미 감싼 div는 내용 칸 안에 그대로 들어간다', () => {
    expect(slots(shell({ children: <AlertTitle>삭제할 수 없습니다</AlertTitle> })).map(slotName)).toEqual(['alert-content'])
    const wrapped = slots(
      shell({
        children: [
          <Info key="i" aria-hidden />,
          <div key="w" className="flex flex-col">
            <AlertTitle>제목</AlertTitle>
          </div>,
        ],
      }),
    )
    expect(wrapped.map(slotName)).toEqual(['icon', 'alert-content'])
    expect((React.Children.toArray(wrapped[1].props.children)[0] as Element).type).toBe('div')
  })

  it('설명 칸은 div라 목록을 담고, 목록에 번호와 좁은 줄 간격을 준다', () => {
    const description = AlertDescription({ children: <ol><li>하나</li></ol> }) as Element
    expect(description.type).toBe('div')
    expect(description.props.className).toContain('[&_ol]:list-decimal')
    expect(description.props.className).toContain('[&_:is(ol,ul)]:gap-0.5')
  })
})

describe('Alert 글자', () => {
  it('바탕은 text-body-3-regular, 제목은 text-body-3-semibold다', () => {
    const root = shell({ children: <AlertTitle>제목</AlertTitle> })
    expect(root.props.className).toContain('text-body-3-regular')
    expect(root.props.className).not.toContain('text-body-2-regular')
    expect((AlertTitle({ children: '제목' }) as Element).props.className).toContain('text-body-3-semibold')
  })

  it('문서의 부위 설명이 같은 Text Style과 AlertAction을 적는다', () => {
    const anatomy = components.find((component) => component.id === 'alert')?.anatomy ?? []
    const note = (part: string) => anatomy.find((item) => item.part === part)?.note ?? ''
    expect(note('title')).toContain('text-body-3-semibold')
    expect(note('body')).toContain('text-body-3-regular')
    expect(note('action')).toContain('AlertAction')
  })
})
