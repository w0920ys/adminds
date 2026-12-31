import type { ReactNode } from 'react'
import { Loader2, TriangleAlert } from 'lucide-react'
import { DocPage, DocSection } from '@/components/docs/DocPage'
import { DoDont } from '@/components/docs/DoDont'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Card } from '@/components/ui/card'

const STATES = [
  {
    name: 'default',
    line: '아무 일도 일어나지 않은 평상시. 나머지 상태는 모두 여기서 벗어난 정도로 읽혀요',
  },
  {
    name: 'hover',
    line: '포인터가 위에 있어요. 누를 수 있다는 예고일 뿐 아직 아무것도 일어나지 않았어요',
  },
  {
    name: 'focus',
    line: '키보드가 지금 이 요소에 있어요. 탭으로 이동하는 사람에게는 이것이 유일한 위치 표시예요',
  },
  { name: 'active', line: '누르고 있는 중. 손을 떼면 끝나요' },
  {
    name: 'disabled',
    line: '지금은 쓸 수 없어요. 조건이 갖춰지면 다시 쓸 수 있다는 뜻까지 담아요',
  },
  { name: 'loading', line: '요청이 진행 중이고 결과는 아직 없어요' },
  { name: 'error', line: '입력이나 요청이 실패했어요. 사용자가 고칠 것이 남아 있어요' },
]

const DEMOS: { name: string; force?: string; node: ReactNode; note: string }[] = [
  { name: 'default', node: <Button>저장</Button>, note: '나머지를 재는 기준' },
  {
    name: 'hover',
    force: 'state-hover',
    node: <Button>저장</Button>,
    note: '배경이 한 단계 움직여요. 면으로 채워진 컨트롤 기준. 테두리로 정체성을 나타내는 컨트롤은 아래를 봐요',
  },
  {
    name: 'focus',
    force: 'state-focus',
    node: <Button>저장</Button>,
    note: '테두리 바깥에 링이 생겨요',
  },
  {
    name: 'active',
    node: <Button>저장</Button>,
    note: '이 시스템은 눌림 효과를 따로 주지 않아요',
  },
  {
    name: 'disabled',
    node: <Button disabled>저장</Button>,
    note: '흐려지고 포인터 이벤트가 사라져요',
  },
  {
    name: 'loading',
    node: (
      <Button disabled>
        <Loader2 className="animate-spin" aria-hidden />
        저장 중
      </Button>
    ),
    note: 'disabled를 함께 걸어 두 번 눌리지 않게 해요',
  },
]

const RULES = [
  {
    title: '포커스는 언제나 보여요',
    body: '포커스 링을 지우는 것은 키보드로 쓰는 사람의 커서를 지우는 일과 같아요. outline-none만 적고 끝내지 않아요. 이 시스템의 Button에는 outline-none과 focus-visible:ring-2가 함께 걸려 있어요. 마우스로 누를 때는 링이 뜨지 않고 탭으로 옮겨올 때만 떠요. 커스텀 컨트롤을 새로 만들 때도 이 조합을 그대로 가져가요.',
  },
  {
    title: 'disabled는 이유를 함께 알려요',
    body: '흐리게만 해두면 사용자는 고장으로 읽어요. 왜 못 쓰는지를 버튼 옆 문장이나 툴팁에 적어요. \'권한이 없어 수정할 수 없어요.\', \'승인 대기 중에는 바꿀 수 없어요.\' 이유를 한 줄로 적을 수 없다면 disabled로 막지 말고, 눌렀을 때 이유를 말하는 편이 나아요.',
  },
  {
    title: 'loading은 중복 실행을 막아요',
    body: '스피너만 돌리고 버튼을 살려두면 같은 요청이 두 번 나가요. loading이면 disabled도 함께 걸어요. 라벨은 \'저장\'에서 \'저장 중\'으로 바꾸되 길이를 크게 흔들지 않아 버튼 너비가 튀지 않게 해요. 목록 전체를 다시 불러오는 동안에는 스피너 하나보다 자리를 지키는 스켈레톤이 나아요.',
  },
  {
    title: 'error는 색만으로 표시하지 않아요',
    body: '빨간 테두리 하나로는 색을 구분하지 못하는 사람에게 아무 정보도 주지 못해요. 테두리, 아이콘, 문장 셋을 함께 둬요. 문장은 필드 바로 아래에 두고 aria-describedby로 필드와 묶어, 스크린리더가 필드를 읽을 때 이유까지 읽게 해요.',
  },
]

export function StatePage() {
  return (
    <DocPage
      title="State"
      description="상태는 컴포넌트마다 다시 정하지 않고 시스템 전체에서 같은 뜻으로 써요. 어드민은 같은 버튼을 하루에 수십 번 누르는 화면이라, 상태가 화면마다 다르게 보이면 매번 다시 확인하게 돼요."
    >
      <DocSection title="Overview">
        <p className="text-muted-foreground text-body-2-regular">
          hover, focus, disabled 같은 상호작용 상태의 종류와 표현 규칙을 정해요. 상태를
          표현하는 색상값은 Color에서, 문장 부호나 종결 어미 같은 표기 형식은 Writing에서
          다루고, 상태에 따라 쓰는 문구 자체는 아래 Rules에서 이 문서가 정해요. 컴포넌트에
          새 상태를 추가하거나 상태 표현이 화면마다 다르게 보일 때 이 문서를 확인해요.
        </p>
      </DocSection>

      <DocSection title="States">
        <Card variant="surface" className="gap-0 divide-y overflow-hidden py-0">
          {STATES.map((state) => (
            <div key={state.name} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 p-4">
              <code className="w-20 shrink-0 text-body-3-regular font-mono">{state.name}</code>
              <span className="text-muted-foreground text-body-2-regular">{state.line}</span>
            </div>
          ))}
        </Card>
      </DocSection>

      <DocSection title="Comparison">
        <p className="text-muted-foreground text-body-2-regular">
          hover와 focus는 실제 입력이 있어야 나타나므로 문서에서는 보이지 않아요. tokens.css가 hover와
          focus-visible 변형을 .state-hover / .state-focus 컨테이너 안에서도 적용되도록 확장해 두었고, 아래
          카드가 그 클래스를 써요. 전시 도구를 시스템 안에 두면 문서에 그린 상태와 실제 스타일이 어긋날
          일이 없어요. 대신 이 두 클래스는 문서 전시 외의 곳에서는 쓰지 않아요.
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {DEMOS.map((demo) => (
            <Card key={demo.name} variant="surface" className="gap-0 p-4">
              <p className="text-muted-foreground mb-3 text-caption-1-semibold">
                {demo.name.toUpperCase()}
              </p>
              <div className={cn('flex min-h-10 items-center', demo.force)}>{demo.node}</div>
              <p className="text-muted-foreground mt-3 text-caption-1-regular">{demo.note}</p>
            </Card>
          ))}
        </div>
        <p className="text-muted-foreground text-body-2-regular">
          active는 강제 클래스를 두지 않았어요. 이 시스템은 누르는 순간에 별도 스타일을 주지 않기
          때문이에요. 어드민은 같은 버튼을 연달아 누르는 화면이라 눌림 효과가 쌓이면 화면이 시끄러워져요.
          누른 사실은 눌림 효과가 아니라 결과(토스트, 목록 갱신)로 알려요.
        </p>
        <p className="text-muted-foreground text-body-2-regular">
          위 hover 데모는 Button처럼 면으로 채워진 컨트롤 기준이에요. 테두리로 정체성을 나타내는 컨트롤은
          배경을 이미 disabled(불투명도)와 readonly(Input의 읽기 전용 배경)가 쓰고 있어 hover까지 배경을
          두면 상태끼리 서로를 가려요. 그래서 이런 컨트롤은 배경 대신 테두리를 한 단계 움직여요. "아직 아무것도 일어나지 않았다"는 같은 뜻을 테두리로 옮겼을 뿐, hover가 가리키는 뜻 자체는
          다르지 않아요.
        </p>
      </DocSection>

      <DocSection title="Error">
        <p className="text-muted-foreground text-body-2-regular">
          error는 버튼이 아니라 입력과 요청에 붙어요. 버튼을 빨갛게 만드는 대신 실패한 필드와 실패한
          요청에 표시해요.
        </p>
        <Card variant="surface" className="gap-0 p-4">
          <div className="flex max-w-sm flex-col gap-1.5">
            <label htmlFor="state-error-demo" className="text-label-1-medium">
              이메일
            </label>
            <input
              id="state-error-demo"
              readOnly
              value="hong@"
              aria-invalid
              aria-describedby="state-error-demo-message"
              className="border-destructive bg-surface h-control rounded-md border px-3 text-body-2-regular"
            />
            <p
              id="state-error-demo-message"
              className="text-destructive flex items-start gap-1.5 text-caption-1-regular"
            >
              <TriangleAlert size={13} className="mt-0.5 shrink-0" aria-hidden />
              이메일 형식이 아니에요. example@company.com 형태로 입력하세요.
            </p>
          </div>
        </Card>
      </DocSection>

      <DocSection title="Rules">
        <div className="flex flex-col gap-3">
          {RULES.map((rule) => (
            <Card key={rule.title} variant="surface" className="gap-0 p-4">
              <p className="text-body-2-semibold">{rule.title}</p>
              <p className="text-muted-foreground mt-1.5 text-body-2-regular">{rule.body}</p>
            </Card>
          ))}
        </div>
      </DocSection>

      <DocSection title="Guidelines">
        <DoDont
          do={[
            '포커스 링을 그대로 둬요',
            'disabled 옆에 못 쓰는 이유를 적어요',
            'loading에는 disabled를 함께 걸어요',
            'error는 테두리, 아이콘, 문장을 함께 써요',
          ]}
          dont={[
            'outline-none만 적고 대체 표시를 만들지 않아요',
            '이유를 말할 수 없는 곳에 disabled를 걸지 않아요',
            '요청 중에 같은 버튼을 다시 누를 수 있게 두지 않아요',
            '.state-hover / .state-focus를 문서 전시 밖에서 쓰지 않아요',
          ]}
        />
      </DocSection>
    </DocPage>
  )
}
