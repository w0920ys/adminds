import { useEffect, useState, type ReactNode } from 'react'
import { Info, Pencil, Trash2 } from 'lucide-react'
import { Bounds } from '@/components/docs/Bounds'
import { ComponentPage } from '@/components/docs/ComponentPage'
import { ExampleFrame } from '@/components/docs/ExampleFrame'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger, type TooltipPlacement } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import { getComponent } from '@/data/registry'
import { Placeholder } from '@/routes/Placeholder'

/*
 * Playground 전용(Properties는 축이 없어 비어 있다). side는 열려야만
 * 값이 갈리는 prop이라 defaultOpen으로 강제해 봤지만 Radix Tooltip은
 * 열림 상태를 포인터·포커스가 쥐고 있어 유지되지 않았다 — 격자에
 * 똑같이 생긴 트리거만 남고 말풍선은 뜨지 않았다. 실제 호버로 열리는
 * 진짜 컴포넌트 하나만 보인다.
 */
function renderTooltip() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline" size="sm">
          담당자
        </Button>
      </TooltipTrigger>
      <TooltipContent>홍길동</TooltipContent>
    </Tooltip>
  )
}

function renderGuidelineExample(guidelineId: string, kind: 'do' | 'dont'): ReactNode {
  switch (guidelineId) {
    case 'icon-only-button':
      return kind === 'do' ? (
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="수정">
              <Pencil />
            </Button>
          </TooltipTrigger>
          <TooltipContent>수정</TooltipContent>
        </Tooltip>
      ) : (
        <Button variant="ghost" size="icon">
          <Pencil />
        </Button>
      )

    case 'not-only-source':
      return kind === 'do' ? (
        <div className="flex flex-col gap-1.5">
          <Tooltip>
            <TooltipTrigger asChild>
              <span tabIndex={0} className="w-fit">
                <Button variant="outline" size="sm" disabled>
                  승인
                </Button>
              </span>
            </TooltipTrigger>
            <TooltipContent>권한이 없습니다</TooltipContent>
          </Tooltip>
          <p className="text-muted-foreground text-caption-1-regular">권한이 없어 승인할 수 없습니다</p>
        </div>
      ) : (
        <Tooltip>
          <TooltipTrigger asChild>
            <span tabIndex={0} className="w-fit">
              <Button variant="outline" size="sm" disabled>
                승인
              </Button>
            </span>
          </TooltipTrigger>
          <TooltipContent>권한이 없습니다</TooltipContent>
        </Tooltip>
      )

    case 'single-line':
      return kind === 'do' ? (
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="삭제">
              <Trash2 />
            </Button>
          </TooltipTrigger>
          <TooltipContent>삭제</TooltipContent>
        </Tooltip>
      ) : (
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="삭제">
              <Trash2 />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            이 항목을 삭제하면 연결된 하위 항목도 함께 지워지고 되돌릴 수 없으니 신중하게 결정하세요
          </TooltipContent>
        </Tooltip>
      )

    default:
      return null
  }
}

function renderExample(exampleId: string): ReactNode {
  switch (exampleId) {
    case 'icon-button':
      return (
        <div className="flex gap-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="수정">
                <Pencil />
              </Button>
            </TooltipTrigger>
            <TooltipContent>수정</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="삭제">
                <Trash2 />
              </Button>
            </TooltipTrigger>
            <TooltipContent>삭제</TooltipContent>
          </Tooltip>
        </div>
      )

    case 'truncated-text':
      return (
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="block w-32 truncate text-body-2-regular">워크스페이스 전체 관리 권한을 가진 최고 관리자</span>
          </TooltipTrigger>
          <TooltipContent>워크스페이스 전체 관리 권한을 가진 최고 관리자</TooltipContent>
        </Tooltip>
      )

    case 'disabled-reason':
      return (
        <div className="flex flex-col gap-1.5">
          <Tooltip>
            <TooltipTrigger asChild>
              <span tabIndex={0} className="w-fit">
                <Button size="sm" disabled>
                  게시
                </Button>
              </span>
            </TooltipTrigger>
            <TooltipContent side="right">필수 항목을 먼저 채우세요</TooltipContent>
          </Tooltip>
          <p className="text-muted-foreground text-caption-1-regular">필수 항목을 먼저 채워야 게시할 수 있습니다</p>
        </div>
      )

    case 'table-header':
      return (
        <div className="bg-surface flex items-center gap-1 rounded-md border px-3 py-2">
          <span className="text-caption-1-regular">전환율</span>
          <Tooltip>
            <TooltipTrigger asChild>
              <button type="button" aria-label="전환율 설명" className="text-muted-foreground">
                <Info size={13} aria-hidden />
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom">방문자 중 결제까지 이어진 비율입니다</TooltipContent>
          </Tooltip>
        </div>
      )

    case 'long-text':
      return (
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline" size="sm">
              정책 안내
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            승인 없이 삭제하면 감사 로그에만 남고 사용자에게는 따로 알림이 가지 않습니다
          </TooltipContent>
        </Tooltip>
      )

    case 'screen-edge':
      return (
        <Bounds className="flex justify-end">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="더보기">
                <Info aria-hidden />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="left">화면 밖으로 나가면 반대쪽으로 뒤집힌다</TooltipContent>
          </Tooltip>
        </Bounds>
      )

    case 'touch-device':
      return (
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="새로고침">
              <Info aria-hidden />
            </Button>
          </TooltipTrigger>
          <TooltipContent>터치 기기는 호버가 없어 우연히 발견되진 않지만, 트리거를 탭하면 뜬다</TooltipContent>
        </Tooltip>
      )

    case 'narrow-screen':
      return (
        <Bounds className="w-40">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="sm" className="w-full">
                담당자 배정
              </Button>
            </TooltipTrigger>
            <TooltipContent>담당자를 배정합니다</TooltipContent>
          </Tooltip>
        </Bounds>
      )

    default:
      return null
  }
}

/*
 * Anatomy 무대에는 말풍선을 열어 둔 채로 그린다. 그림이 실제 말풍선과
 * 따로 놀지 않게 진짜 Tooltip을 open으로 열고, Placement 절과 같은
 * 방식으로 말풍선을 이 무대 안(container)으로 내보낸다. document.body로
 * 나가면 Anatomy가 무대 안에서 부위를 찾지 못한다. 무대에 transform을
 * 걸어 fixed의 기준 상자로 만든다.
 *
 * 꼬리는 TooltipContent 안쪽에서 그려져 data-anatomy를 넘길 통로가
 * 없다. 말풍선이 붙은 뒤 무대 안의 꼬리 svg에 표시만 단다.
 *
 * 위쪽 여백(pt-28)은 말풍선 자리이자, 꼬리를 무대 세로 가운데보다 아래로
 * 내리는 몫이다. 꼬리가 가운데에 있으면 Tail 지시선이 아래 라벨에서
 * 올라오며 트리거를 가로지른다.
 */
function AnatomyPreview() {
  const [stage, setStage] = useState<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!stage) return
    const markTail = () => {
      const tail = stage.querySelector('[data-slot="tooltip-content"] svg')
      if (tail && tail.getAttribute('data-anatomy') !== 'tail') tail.setAttribute('data-anatomy', 'tail')
    }
    markTail()
    const observer = new MutationObserver(markTail)
    observer.observe(stage, { subtree: true, childList: true })
    return () => observer.disconnect()
  }, [stage])

  return (
    <div ref={setStage} data-slot="tooltip-anatomy-stage" className="transform-gpu pt-28">
      {stage && (
        <Tooltip open>
          <TooltipTrigger asChild>
            <Button data-anatomy="trigger" variant="outline">
              담당자
            </Button>
          </TooltipTrigger>
          <TooltipContent data-anatomy="content" container={stage} avoidCollisions={false}>
            홍길동
          </TooltipContent>
        </Tooltip>
      )}
    </div>
  )
}

/*
 * 위치 표본은 열두 말풍선을 한꺼번에 열어 둔다. 우리 Tooltip은 open을
 * 넘기면 그 값을 그대로 따르므로(Radix가 보내는 닫힘 신호는 onOpenChange로만
 * 흘러간다) defaultOpen과 달리 호버가 빠져도 닫히지 않는다.
 *
 * 열린 말풍선은 document.body가 아니라 이 무대 안으로 내보낸다. body로
 * 나가면 position:fixed라 main을 스크롤해도 GNB 위에 떠 있다. 무대에
 * transform을 걸어 fixed의 기준 상자로 만들고 그 안에 붙이면 말풍선이
 * 트리거와 함께 스크롤되고 main 바깥에서는 잘린다.
 * 꼬리 예시도 같은 방식으로 연다.
 *
 * 표본은 이름이 가리키는 자리 그대로 보여야 하므로 avoidCollisions를 끈다.
 * 켜 두면 무대가 아직 화면 아래에 있을 때 자리가 모자라다고 보고 뒤집는다.
 */

type PlacementGroup = {
  side: string
  /** 말풍선이 뜰 자리를 비워 두도록 트리거를 칸의 반대쪽으로 민다 */
  cell: string
  items: { placement: TooltipPlacement; label: string }[]
}

const PLACEMENT_GROUPS: PlacementGroup[] = [
  {
    side: 'top',
    cell: 'items-end justify-center pb-4',
    items: [
      { placement: 'top-left', label: '왼쪽 맞춤' },
      { placement: 'top-center', label: '가운데 맞춤' },
      { placement: 'top-right', label: '오른쪽 맞춤' },
    ],
  },
  {
    side: 'bottom',
    cell: 'items-start justify-center pt-4',
    items: [
      { placement: 'bottom-left', label: '왼쪽 맞춤' },
      { placement: 'bottom-center', label: '가운데 맞춤' },
      { placement: 'bottom-right', label: '오른쪽 맞춤' },
    ],
  },
  {
    side: 'left',
    cell: 'items-center justify-end pr-4',
    items: [
      { placement: 'left-top', label: '위 맞춤' },
      { placement: 'left-center', label: '가운데 맞춤' },
      { placement: 'left-bottom', label: '아래 맞춤' },
    ],
  },
  {
    side: 'right',
    cell: 'items-center justify-start pl-4',
    items: [
      { placement: 'right-top', label: '위 맞춤' },
      { placement: 'right-center', label: '가운데 맞춤' },
      { placement: 'right-bottom', label: '아래 맞춤' },
    ],
  },
]

const PLACEMENT_RULES = [
  '기본 자리는 top-center예요. 따로 이유가 없으면 바꾸지 않아요.',
  '위쪽에 GNB나 표 머리처럼 가리면 안 되는 내용이 바짝 붙어 있으면 bottom에 둬요.',
  '세로로 늘어선 메뉴 항목에는 right를 써서 바로 위아래 항목을 가리지 않게 해요.',
  '트리거가 화면이나 표의 왼쪽 끝에 있으면 left 정렬, 오른쪽 끝에 있으면 right 정렬로 말풍선이 안쪽으로 펼쳐지게 해요. 좌우 위치에서는 같은 이유로 top, bottom 정렬을 골라요.',
  '자리가 모자라면 반대쪽으로 저절로 뒤집혀요. 처음 자리만 정하면 돼요.',
]

function PlacementSection() {
  const [stage, setStage] = useState<HTMLDivElement | null>(null)
  return (
    <>
      <p className="text-muted-foreground text-body-2-regular">
        위치는 말풍선이 트리거의 어느 쪽에 뜨는지, 정렬은 그쪽에서 어디에 맞추는지예요. placement에{' '}
        <span className="whitespace-nowrap">'left-center'</span>,{' '}
        <span className="whitespace-nowrap">'right-bottom'</span>처럼 위치와 정렬을 한 이름으로 줘요. 위아래에 뜨면 정렬을 left,
        center, right로, 좌우에 뜨면 top, center, bottom으로 읽어요. 꼬리는 정렬과 상관없이 늘 트리거
        가운데를 가리키고, 정렬에 따라 말풍선의 가운데, 앞쪽, 뒤쪽에 붙어요.
      </p>
      <p className="text-muted-foreground text-body-2-regular">
        placement는 Radix의 side와 align으로 풀려요. 앞 단어가 side, 뒤 단어가 align이고, left와 top은
        start, right와 bottom은 end, center는 center예요. side와 align을 직접 줘도 되고, 둘 다 주면
        placement가 우선해요.
      </p>
      <ExampleFrame>
        <div ref={setStage} data-slot="tooltip-placement-stage" className="flex transform-gpu flex-col gap-6">
          {PLACEMENT_GROUPS.map((group) => (
            <div key={group.side} className="flex flex-col gap-2">
              <span className="text-muted-foreground text-caption-1-regular">{group.side}</span>
              <div className="grid gap-3 sm:grid-cols-3">
                {group.items.map((item) => (
                  <div key={item.placement} className={cn('bg-surface flex h-36 rounded-md border', group.cell)}>
                    {stage && (
                      <Tooltip open>
                        <TooltipTrigger asChild>
                          <Button variant="outline" size="sm" className="w-24">
                            트리거
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent placement={item.placement} container={stage} avoidCollisions={false}>
                          <span className="block text-body-3-semibold">{item.placement}</span>
                          <span className="block">{item.label}</span>
                        </TooltipContent>
                      </Tooltip>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ExampleFrame>
      <ol className="text-muted-foreground flex max-w-2xl list-decimal flex-col gap-2 pl-6 text-body-2-regular">
        {PLACEMENT_RULES.map((rule) => (
          <li key={rule}>{rule}</li>
        ))}
      </ol>
    </>
  )
}

const TAIL_EXAMPLES = [
  { id: 'shown', title: '꼬리 보이기', note: 'showTail 기본값(true)이에요.', showTail: true },
  { id: 'hidden', title: '꼬리 숨기기', note: 'showTail={false}예요.', showTail: false },
] as const

function TailSection() {
  const [stage, setStage] = useState<HTMLDivElement | null>(null)
  return (
    <>
      <p className="text-muted-foreground text-body-2-regular">
        꼬리는 몸통과 같은 색으로 이어 붙여 둘 사이에 선이나 그림자가 없어요. 기본은 꼬리를 보여요.
        아이콘 버튼처럼 작은 트리거가 여럿 붙어 있을 때 어느 것을 설명하는지 꼬리가 짚어 줘요. 가리킬
        대상이 바로 아래 하나뿐이라 헷갈릴 일이 없을 때는 숨겨도 돼요. 꼬리를 숨기면 말풍선 모서리가
        트리거 모서리에 맞춰져요.
      </p>
      <div ref={setStage} data-slot="tooltip-tail-stage" className="grid transform-gpu gap-4 sm:grid-cols-2">
        {TAIL_EXAMPLES.map((example) => (
          <div key={example.id} className="flex min-w-0 flex-col gap-3">
            <div>
              <strong className="text-body-2-semibold">{example.title}</strong>
              <p className="text-muted-foreground mt-2 text-body-2-regular">{example.note}</p>
            </div>
            <ExampleFrame>
              <div className="flex h-28 items-end justify-center pb-2">
                {stage && (
                  <Tooltip open>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon" aria-label="수정">
                        <Pencil />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent showTail={example.showTail} container={stage} avoidCollisions={false}>
                      수정
                    </TooltipContent>
                  </Tooltip>
                )}
              </div>
            </ExampleFrame>
          </div>
        ))}
      </div>
    </>
  )
}

export function TooltipPage() {
  const meta = getComponent('tooltip')
  if (!meta) return <Placeholder title="Tooltip 메타를 찾을 수 없습니다" />

  return (
    <ComponentPage
      meta={meta}
      render={renderTooltip}
      preview={<AnatomyPreview />}
      renderGuidelineExample={renderGuidelineExample}
      renderExample={renderExample}
      extraSections={[
        { title: 'Placement', node: <PlacementSection /> },
        { title: 'Tail', node: <TailSection /> },
      ]}
    />
  )
}
