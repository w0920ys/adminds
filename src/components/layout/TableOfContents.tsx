import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router'
import { assignHeadingIds } from '@/lib/heading-id'
import { readHash, scrollRoot, scrollToHeading } from '@/lib/scroll'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { cn } from '@/lib/utils'
import { Card } from '@/components/ui/card'

type Heading = {
  id: string
  text: string
  /** 2 또는 3 */
  level: 2 | 3
}

type TocState = { headings: Heading[]; active: string | null }

const TocContext = createContext<TocState>({ headings: [], active: null })

/*
 * 목차는 두 곳에 선다. 넓은 화면(xl 이상)에서는 본문 오른쪽에 붙고, 그보다 좁으면
 * 본문 폭을 지키려고 문서 머리 아래 접는 목차가 된다. 둘이 같은 절 목록과 지금
 * 위치를 쓰도록 수집은 여기 한 곳에서 하고 두 목차는 그것을 읽기만 한다.
 */
export function TocProvider({ children }: { children: ReactNode }) {
  /*
   * search도 함께 본다. 탭으로 나뉜 문서는 지금 탭을 ?tab=으로 주소에 남기고,
   * 보이지 않는 탭의 절은 DOM에 없다. 탭이 바뀌면 주소가 바뀌므로 그때 다시
   * 모으면 목차에는 지금 보이는 탭의 절만 남는다.
   */
  const { pathname, search } = useLocation()
  const [headings, setHeadings] = useState<Heading[]>([])
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const main = scrollRoot()
    if (!main) return

    /* 렌더가 끝난 뒤 훑는다. 측정이 아니라 목록 수집이므로 한 프레임 뒤로 미뤄도 된다 */
    const collect = () => {
      const nodes = assignHeadingIds(main)
      const found = nodes.map((node): Heading => ({
        id: node.id,
        text: node.textContent?.trim() ?? '',
        level: node.tagName === 'H2' ? 2 : 3,
      }))
      setHeadings(found)
      setActive(found[0]?.id ?? null)
      return nodes
    }

    const nodes = collect()
    if (nodes.length === 0) return

    const cleanups: Array<() => void> = []

    /*
     * 복사해 둔 주소로 들어온 경우. id는 방금 collect()가 붙였으므로
     * 그 전에는 대상을 찾을 수 없다 — 이 순서가 중요하다.
     * scrollToHeading은 대상이 없으면 스스로 아무것도 하지 않으므로 미리 걸러
     * 부르지 않는다 — 여기서 하는 조회는 오직 옵저버를 붙일지 정하기 위한 것이다.
     */
    const hash = readHash()
    if (hash) {
      scrollToHeading(hash)
      const target = document.getElementById(hash)
      const content = main.firstElementChild
      if (target && content) {
        /*
         * 토큰을 실측해 채우는 문서는 마운트 뒤에도 내용이 자라 대상이 아래로 밀린다.
         * 시간을 재는 대신 크기가 바뀔 때마다 다시 맞추고, 자라기를 멈추면 손을 뗀다.
         */
        const settle = new ResizeObserver(() => scrollToHeading(hash))
        settle.observe(content)
        /*
         * 튜닝한 값이 아니다. 실측해 채우는 문서는 값을 읽고, 거기서 파생값(hex 등)을
         * 다시 계산하는 순서로 커밋이 두어 번 이어지고 나면 자라기가 끝난다.
         * 1000ms는 그보다 넉넉히 잡은 상한이다.
         */
        const release = setTimeout(() => settle.disconnect(), 1000)
        cleanups.push(() => {
          settle.disconnect()
          clearTimeout(release)
        })
      }
    }

    /*
     * 교차 여부만 보면 관찰 시작 시의 초기 콜백에서 여러 제목이 한꺼번에 보고되어
     * 엉뚱한 항목이 잡힌다. 관찰은 '무언가 바뀌었다'는 신호로만 쓰고,
     * 현재 위치는 매번 제목들의 좌표를 재서 정한다 —
     * 무대 상단에서 1/3 지점 위에 있는 마지막 제목이 지금 읽고 있는 절이다.
     */
    const root = main
    const pick = () => {
      if (!root) return

      const EDGE = 8
      const maxScroll = root.scrollHeight - root.clientHeight

      /*
       * 스크롤할 곳이 없는 문서는 전체가 한눈에 들어오므로 첫 제목이 현재 위치다.
       * 이 갈래를 먼저 두지 않으면 아래 두 조건이 동시에 참이 되어
       * 순서가 우연히 승자를 정한다.
       */
      if (maxScroll <= EDGE) {
        setActive(nodes[0]?.id ?? null)
        return
      }

      /*
       * 스크롤 양 끝은 판정선으로 정하지 않는다.
       * 첫 절이 짧으면 맨 위에서도 다음 제목이 판정선을 넘고,
       * 마지막 절이 짧으면 끝까지 내려도 그 제목이 판정선까지 올라오지 못한다.
       */
      if (root.scrollTop <= EDGE) {
        setActive(nodes[0]?.id ?? null)
        return
      }
      if (maxScroll - root.scrollTop <= EDGE) {
        setActive(nodes[nodes.length - 1]?.id ?? null)
        return
      }

      const line = root.getBoundingClientRect().top + root.clientHeight / 3
      let current = nodes[0]?.id ?? null
      for (const node of nodes) {
        if (node.getBoundingClientRect().top <= line) current = node.id
      }
      setActive(current)
    }

    pick()
    const observer = new IntersectionObserver(pick, { root, threshold: 0 })
    nodes.forEach((node) => observer.observe(node))
    root?.addEventListener('scroll', pick, { passive: true })
    cleanups.push(() => {
      observer.disconnect()
      root?.removeEventListener('scroll', pick)
    })
    return () => cleanups.forEach((cleanup) => cleanup())
  }, [pathname, search])

  return <TocContext.Provider value={{ headings, active }}>{children}</TocContext.Provider>
}

/** 목차 항목 하나. 누르면 그 절로 굴리고 주소 끝을 그 절로 바꾼다 */
function TocLink({ heading, active, onNavigate }: { heading: Heading; active: boolean; onNavigate?: () => void }) {
  return (
    <a
      href={`#${heading.id}`}
      aria-current={active ? 'location' : undefined}
      onClick={(event) => {
        event.preventDefault()
        scrollToHeading(heading.id)
        /* 라우터가 이 항목의 state에 자기 장부를 넣어 둔다. null로 덮으면 지워진다 */
        history.replaceState(history.state, '', `#${heading.id}`)
        onNavigate?.()
      }}
      className={cn(
        'text-label-2-medium block border-l py-1.5',
        heading.level === 3 ? 'pl-6' : 'pl-3',
        active ? 'border-foreground text-foreground' : 'text-muted-foreground hover:text-foreground',
      )}
    >
      {heading.text}
    </a>
  )
}

/** 넓은 화면(xl 이상)에서 본문 오른쪽에 붙는 목차. App Shell의 aside 칸에 놓이고, 보이는 폭은 그 칸이 정한다 */
export function TableOfContents() {
  const { headings, active } = useContext(TocContext)
  if (headings.length < 2) return null

  return (
    <nav aria-label="이 문서의 목차" className="sticky top-8 h-fit">
      {/*
        * 목차 항목은 메뉴 항목과 같은 Label 2 Medium(text-14)이고, 목록 이름은
        * 메뉴 묶음 이름과 같은 Caption 1 Regular다. 본문과 같은 크기면 오른쪽
        * 목록이 본문과 겨룬다.
        */}
      <p className="text-muted-foreground text-caption-1-regular mb-3">Contents</p>
      <ul className="flex flex-col gap-1">
        {headings.map((heading) => (
          <li key={heading.id}>
            <TocLink heading={heading} active={active === heading.id} />
          </li>
        ))}
      </ul>
    </nav>
  )
}

/*
 * xl보다 좁은 화면에서 문서 머리 아래에 서는 접는 목차. 1024 폭에서 오른쪽 목차를
 * 띄우면 본문이 한 줄 길이(max-w-2xl)보다도 좁아져, 목차 폭을 줄여 붙이는 대신
 * 본문 폭을 지키고 필요할 때 펼치게 한다. 처음에는 접혀 있고, 항목을 누르면 접힌다.
 */
export function InlineTableOfContents() {
  const { headings, active } = useContext(TocContext)
  const [open, setOpen] = useState(false)
  if (headings.length < 2) return null

  return (
    <Card variant="surface" className="gap-0 px-4 py-0 xl:hidden">
      <Collapsible open={open} onOpenChange={setOpen}>
        <CollapsibleTrigger className="text-label-2-medium">Contents</CollapsibleTrigger>
        <CollapsibleContent>
          <nav aria-label="이 문서의 목차">
            <ul className="flex flex-col gap-1 pb-2">
              {headings.map((heading) => (
                <li key={heading.id}>
                  <TocLink heading={heading} active={active === heading.id} onNavigate={() => setOpen(false)} />
                </li>
              ))}
            </ul>
          </nav>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  )
}
