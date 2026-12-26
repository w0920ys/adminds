export type ComponentCategory =
  | 'actions'
  | 'inputs'
  | 'navigation'
  | 'feedback'
  | 'data-display'
  | 'chart'

/**
 * 카테고리를 늘어놓는 순서. 읽는 순서이자 LNB의 묶음 순서다.
 * 무엇을 누르는가(actions) → 무엇을 채우는가(inputs) → 어디로 가는가(navigation) →
 * 무엇을 보는가(data-display) → 무엇을 그림으로 보는가(chart) → 무엇을 듣는가(feedback) 순으로 좁혀 읽는다.
 */
export const categoryOrder: ComponentCategory[] = [
  'actions',
  'inputs',
  'navigation',
  'data-display',
  'chart',
  'feedback',
]

export const categoryLabel: Record<ComponentCategory, string> = {
  actions: 'Actions',
  inputs: 'Inputs',
  navigation: 'Navigation',
  'data-display': 'Data Display',
  chart: 'Chart',
  feedback: 'Feedback',
}

export type ComponentStatus = 'draft' | 'review' | 'stable' | 'deprecated'

export type AnatomyPart = {
  /** 미리보기의 data-anatomy 속성과 맞물리는 id */
  part: string
  /** 해부도에 표시할 이름 */
  label: string
  /** 치수·역할 설명 */
  note: string
  /** 없어도 되는 부위인지 */
  optional?: boolean
}

export type PropertyOption = {
  value: string
  /** 이 옵션을 언제 쓰는가 */
  note?: string
}

export type ComponentProperty = {
  /** 축의 식별자. 컴포넌트의 실제 prop일 수도 있고(variant, size), 조합으로 표현되는 축일 수도 있다(layout, width, state) */
  name: string
  /** 문서에 표시할 제목 */
  title: string
  /** 이 축이 무엇을 정하는가 */
  description: string
  options: PropertyOption[]
  /** grid = 옵션을 격자로, row = 한 줄로, matrix = 다른 축과 교차 */
  display: 'grid' | 'row' | 'matrix'
  /** display가 matrix일 때 교차할 축 이름 */
  crossWith?: string
}

export type Guideline = {
  /** 예시 렌더링을 페이지가 주입할 때 쓰는 식별자 */
  id: string
  title: string
  body: string
  do?: string[]
  dont?: string[]
}

/** 관련 컴포넌트 하나. why는 어떤 때 그 컴포넌트로 가는지 짧게 적어요 */
export type RelatedComponent = { id: string; why: string }

export type Example = {
  /** 예시 렌더링을 페이지가 주입할 때 쓰는 식별자 */
  id: string
  title: string
  note: string
  /** 켜면 Usage, Cases 격자의 두 칸을 다 쓴다. 화면 틀처럼 반 폭에서는 내용이 사라지는 예시에만 쓴다 */
  wide?: boolean
}

/** 코드에서 쓰는 prop 하나. Properties의 디자인 축과 달리 실제 타입과 기본값을 적는다 */
export type ComponentProp = {
  name: string
  /** TypeScript 타입 그대로. 값이 정해진 문자열이면 '\'a\' | \'b\'' 꼴로 적는다 */
  type: string
  /** 기본값. 없으면 적지 않는다 */
  default?: string
  description: string
}

/**
 * 컴포넌트를 코드로 가져다 쓰는 데 필요한 것. 설치 명령은 여기에 적지 않는다 —
 * registry.json의 항목 이름에서 만들어 레지스트리와 어긋나지 않게 한다.
 */
export type ComponentCode = {
  /** import 한 줄 */
  import: string
  /** 가장 짧은 사용 예 */
  usage: string
  props: ComponentProp[]
}

export type ComponentMeta = {
  id: string
  name: string
  /**
   * 검색에서 이 컴포넌트를 부르는 다른 이름들.
   * 문서 본문이 얇아 전문 검색만으로는 "모달"이 Dialog에 닿지 않으므로
   * 사람이 실제로 치는 말을 손으로 적어 둔다. 한국어 이름과 흔한 오표기를 함께 넣는다.
   */
  aliases: string[]
  category: ComponentCategory
  status: ComponentStatus
  /** 컴포넌트나 그 문서가 처음 실린 버전. */
  addedIn: string
  /** 컴포넌트나 그 문서가 마지막으로 바뀐 버전. 구현과 이 메타(문서) 중 어느 쪽이 바뀌었든 갱신한다. */
  changedIn: string
  purpose: string
  /** 이 컴포넌트를 쓰는 때. Design 탭 When to use 절의 왼쪽 목록이에요 */
  whenToUse: string[]
  /** 쓰지 않는 때와 대신 쓸 것. When to use 절의 오른쪽 목록이에요 */
  whenNotToUse: string[]
  /** 접근성 사실. 소스의 role, aria 속성과 기존 문서 글에서만 옮겨요 */
  accessibility: string[]
  /** 실제로 함께 쓰거나 갈음하는 컴포넌트. id는 registry의 컴포넌트 id예요 */
  related: RelatedComponent[]
  anatomy: AnatomyPart[]
  properties: ComponentProperty[]
  guidelines: Guideline[]
  usage: Example[]
  cases: Example[]
  /** 코드로 가져다 쓰는 법. 있으면 문서에 Code 절이 생긴다 */
  code?: ComponentCode
  verified: boolean
}

export const components: ComponentMeta[] = [
  {
    id: 'button',
    name: 'Button',
    aliases: ['버튼', 'cta', '액션', 'action'],
    category: 'actions',
    status: 'stable',
    addedIn: 'v0.2.0',
    changedIn: 'v0.32.0',
    purpose: '사용자가 즉시 실행할 수 있는 동작을 나타내요. 페이지 이동은 링크를 써요.',
    whenToUse: [
      '저장, 삭제, 내보내기처럼 누르면 그 자리에서 무언가를 실행할 때 써요.',
      '페이지 헤더, 표 행, Dialog, 빈 상태의 다음 동작에 써요.',
    ],
    whenNotToUse: [
      '다른 페이지나 주소로 이동할 때는 링크를 써요. 버튼으로 이동하면 새 탭 열기와 주소 복사가 동작하지 않아요.',
    ],
    accessibility: [
      '아이콘만 있는 버튼에는 aria-label을 꼭 줘요.',
      '오류는 aria-invalid로 알리고, 위험한 동작은 기본 포커스 위치에 두지 않아요.',
    ],
    related: [
      { id: 'button-group', why: '관련 버튼 여럿을 한 덩어리로 묶을 때' },
      { id: 'dropdown-menu', why: '동작이 넷 이상이라 한 자리에 접을 때' },
      { id: 'alert-dialog', why: '되돌릴 수 없는 동작 전에 확인을 받을 때' },
    ],
    anatomy: [
      { part: 'container', label: 'Container', note: '높이는 size 토큰, 모서리는 radius-md' },
      { part: 'prefix-icon', label: 'Prefix Icon', note: '아이콘 size-4, 라벨과 gap-2(sm은 gap-1.5)', optional: true },
      { part: 'label', label: 'Label', note: 'text-label-1-medium. sm은 text-label-2-medium' },
      { part: 'suffix-icon', label: 'Suffix Icon', note: '아이콘 size-4, 라벨과 gap-2(sm은 gap-1.5)', optional: true },
    ],
    properties: [
      {
        name: 'variant',
        title: 'Variant',
        description: '동작의 위계와 성격을 정해요. 한 화면의 주요 동작에만 default를 써요.',
        display: 'row',
        options: [
          { value: 'default', note: '이 화면에서 가장 중요한 동작' },
          { value: 'secondary', note: '주요 동작 옆의 보조 동작' },
          { value: 'outline', note: '배경과 구분이 필요한 중립 동작' },
          { value: 'ghost', note: '표 행 내부처럼 밀도가 높은 자리' },
          { value: 'destructive', note: '삭제, 차단처럼 되돌리기 어려운 동작' },
          { value: 'link', note: '문장 안에서 동작을 실행할 때' },
        ],
      },
      {
        name: 'size',
        title: 'Size',
        description: '주변 컨트롤의 밀도에 맞춰요. 높이와 글자 크기를 함께 정해요. 같은 줄에 놓이는 컨트롤끼리는 크기를 맞춰요.',
        display: 'row',
        options: [
          { value: 'sm', note: '표 행, 필터 줄. 글자 14px' },
          { value: 'default', note: '기본. 글자 16px' },
          { value: 'lg', note: '빈 상태나 온보딩의 단독 동작. 글자 16px' },
          { value: 'icon', note: '아이콘만 있는 정사각 버튼' },
        ],
      },
      {
        name: 'layout',
        title: 'Layout',
        description: '아이콘과 라벨의 배치를 정해요. 아이콘은 라벨의 뜻을 보강할 때만 써요.',
        display: 'row',
        options: [
          { value: 'label-only', note: '기본' },
          { value: 'icon-leading', note: '동작의 종류를 아이콘으로 먼저 알릴 때' },
          { value: 'icon-trailing', note: '이동, 펼침처럼 결과를 암시할 때' },
          { value: 'icon-only', note: '자리가 좁을 때. aria-label이 반드시 필요' },
        ],
      },
      {
        name: 'width',
        title: 'Width',
        description: '버튼이 차지하는 가로 폭을 정해요.',
        display: 'row',
        options: [
          { value: 'hug', note: '기본' },
          { value: 'fill', note: '모바일 하단 고정 동작, 좁은 폼' },
        ],
      },
      {
        name: 'state',
        title: 'State',
        description: '상호작용과 처리 상황을 나타내요.',
        display: 'grid',
        options: [
          { value: 'default' },
          { value: 'hover', note: '포인터가 올라간 동안' },
          { value: 'focus', note: '키보드 포커스. 항상 보여야 해요' },
          { value: 'disabled', note: '지금 실행할 수 없음. 이유를 함께 알려요' },
          { value: 'loading', note: '처리 중. disabled와 Spinner를 함께 써요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'hierarchy',
        title: 'Hierarchy',
        body: '한 화면에는 주요 동작이 하나만 있어야 해요. default를 여러 개 두면 무엇을 먼저 해야 할지 알 수 없게 돼요. 주요 동작 하나에 default, 그 옆의 대안에 secondary나 outline, 부수적인 동작에 ghost를 써요.',
        do: [
          '주요 동작은 화면당 하나로 제한해요',
          '나란히 놓인 버튼 중 하나만 default로 둬요',
          '취소는 ghost나 outline으로 둬요',
        ],
        dont: [
          '같은 줄의 버튼을 모두 default로 두지 않아요',
          '위계를 색만으로 표현하지 않아요',
        ],
      },
      {
        id: 'destructive-actions',
        title: 'Destructive actions',
        body: '삭제, 차단, 해제처럼 되돌리기 어려운 동작에는 destructive를 써요. 색만으로는 부족하므로 라벨에도 동작을 그대로 적고, 영향 범위가 넓으면 확인 단계를 둬요.',
        do: [
          "라벨에 동작을 그대로 적어요. '확인'이 아니라 '삭제'",
          '되돌릴 수 없는 동작은 확인 단계를 둬요',
        ],
        dont: [
          'destructive를 단순한 강조 용도로 쓰지 않아요',
          '위험한 동작을 기본 포커스 위치에 두지 않아요',
        ],
      },
      {
        id: 'buttons-vs-links',
        title: 'Buttons vs links',
        body: '버튼은 무언가를 실행하고, 링크는 어딘가로 이동해요. 생김새가 아니라 하는 일로 골라요. 이동을 버튼으로 만들면 새 탭 열기나 주소 복사가 동작하지 않아요.',
        do: ['이동에는 링크를 써요', '실행에는 버튼을 써요'],
        dont: ['링크처럼 보이게 하려고 이동을 버튼으로 만들지 않아요'],
      },
    ],
    usage: [
      {
        id: 'page-header',
        title: '페이지 헤더',
        note: "제목 오른쪽에 주요 동작 하나. 예: '사용자 추가'",
      },
      { id: 'table-row', title: '표 행 내부', note: 'sm + ghost로 밀도를 지켜요. 아이콘만 쓸 때는 aria-label을 붙여요' },
      { id: 'confirm-dialog', title: 'Dialog', note: '오른쪽에 실행, 왼쪽에 취소. 위험한 동작은 destructive' },
      { id: 'empty-state', title: '빈 상태', note: 'lg 크기의 단독 동작으로 다음 행동을 제안해요' },
    ],
    cases: [
      { id: 'long-label', title: '긴 라벨', note: '줄바꿈하지 않고 컨테이너를 늘려요. 좁은 화면에서는 width를 fill로' },
      { id: 'icon-only', title: '아이콘만', note: 'aria-label이 없으면 스크린리더에서 이름 없는 버튼이 돼요' },
      { id: 'no-permission', title: '권한 없음', note: 'disabled로 두되 왜 못 하는지 Tooltip이나 보조 문구로 알려요' },
      { id: 'in-progress', title: '처리 중', note: 'disabled + Spinner. 라벨을 진행형으로 바꿔 상태를 알려요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '라벨을 숨기고 아이콘만 남길 때는 aria-label을 유지해요' },
    ],
    code: {
      import: "import { Button } from '@/components/ui/button'",
      usage: '<Button>저장</Button>',
      props: [
        {
          name: 'variant',
          type: "'default' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link'",
          default: "'default'",
          description: '동작의 위계와 성격이에요. 한 화면의 주요 동작에만 default를 써요.',
        },
        {
          name: 'size',
          type: "'sm' | 'default' | 'lg' | 'icon'",
          default: "'default'",
          description: '높이예요. sm은 h-control-sm, default는 h-control, lg는 h-control-lg, icon은 size-control 정사각형이에요.',
        },
        {
          name: 'asChild',
          type: 'boolean',
          default: 'false',
          description: '켜면 버튼 대신 자식 요소에 모양을 입혀요. 링크를 버튼 모양으로 보일 때 a를 자식으로 둬요.',
        },
        {
          name: 'disabled',
          type: 'boolean',
          default: 'false',
          description: '누를 수 없게 해요. 처리 중에는 disabled와 함께 Loader2 아이콘과 진행형 라벨을 둬요.',
        },
        {
          name: 'className',
          type: 'string',
          description: "폭처럼 자리에 따라 바뀌는 것만 더해요. 좁은 화면에서 가득 채울 때 'w-full'을 줘요.",
        },
        {
          name: '...props',
          type: "React.ComponentProps<'button'>",
          description: 'type, onClick, aria-label처럼 button 요소가 받는 속성을 그대로 받아요. 아이콘만 둘 때는 aria-label이 꼭 있어야 해요.',
        },
      ],
    },
    verified: true,
  },
  {
    id: 'button-group',
    name: 'Button Group',
    aliases: ['버튼 그룹', '버튼 묶음', '분할 버튼', 'split button'],
    category: 'actions',
    status: 'stable',
    addedIn: 'v0.25.0',
    changedIn: 'v0.32.0',
    purpose:
      '관련 있는 버튼 여럿을 하나의 덩어리로 묶어요. 상태를 켜고 끄면 Toggle Group을, 눌러서 그 자리에서 실행하고 끝나면 Button Group을 써요.',
    whenToUse: [
      '표 행의 동작 모음, 분할 버튼, 수량 조절처럼 관련 버튼을 한 덩어리로 묶을 때 써요.',
      '누르면 그 자리에서 실행되고 끝나는 버튼을 묶을 때 써요.',
    ],
    whenNotToUse: [
      '눌린 상태를 계속 보여야 하면 Toggle Group을 써요.',
    ],
    accessibility: [
      '묶음에는 role="group"이 붙어요. 묶음이 무엇을 하는지 aria-label로 이름을 줘요.',
    ],
    related: [
      { id: 'button', why: '묶음 안의 낱개 버튼' },
      { id: 'toggle-group', why: '눌린 상태를 계속 보여야 할 때' },
    ],
    anatomy: [
      {
        part: 'container',
        label: 'Container',
        note: '직접 자식(Button, Input 무엇이든)의 맞닿는 테두리를 이어 붙여요. orientation이 가로, 세로를 정해요',
      },
      {
        part: 'separator',
        label: 'Separator',
        note: '테두리 없는 variant를 섞어 쓸 때 경계를 보여요',
        optional: true,
      },
    ],
    properties: [
      {
        name: 'orientation',
        title: 'Orientation',
        description: '버튼이 가로로 늘어서는지 세로로 쌓이는지 정해요.',
        display: 'row',
        options: [
          { value: 'horizontal', note: '기본. 표 행의 동작 모음처럼 가로로 늘어서요' },
          { value: 'vertical', note: '좁은 사이드바처럼 세로 자리가 넉넉할 때' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'group-vs-toggle-group',
        title: 'Button Group vs Toggle Group',
        body: 'Toggle Group은 눌린 상태를 계속 보여요. Button Group은 누르면 그 자리에서 실행되고 끝이에요.',
        do: ['실행하고 끝나는 동작은 Button Group을, 상태를 켜고 끄는 것은 Toggle Group을 써요'],
        dont: ['상태를 계속 표시해야 하는 곳에 Button Group을 쓰지 않아요'],
      },
      {
        id: 'separator-for-borderless',
        title: 'Separators without borders',
        body: '테두리 없는 variant는 구분선을 더해요. default, secondary, ghost처럼 배경만 있는 버튼은 맞닿아도 경계가 보이지 않아요.',
        do: ['outline이 아닌 버튼을 묶을 때는 ButtonGroupSeparator를 더해요'],
        dont: ['테두리 없는 버튼을 구분선 없이 붙여 어디까지가 한 버튼인지 안 보이게 두지 않아요'],
      },
      {
        id: 'label-the-group',
        title: 'Group label',
        body: '묶음 전체에 이름을 줘요. 버튼 하나하나의 이름 말고, 묶음이 통째로 무엇을 하는지도 전해야 해요.',
        do: ['aria-label이나 aria-labelledby로 묶음 전체를 설명해요'],
        dont: ['이름 없이 버튼만 늘어놓지 않아요'],
      },
    ],
    usage: [
      { id: 'row-actions', title: '표 행의 동작 모음', note: '보관, 신고, 미루기처럼 한 행에 딸린 동작 여러 개를 묶어요' },
      { id: 'split-button', title: '분할 버튼', note: '기본 동작과 부가 동작(Dropdown Menu)을 구분선으로 나눠 하나처럼 보여요' },
      { id: 'stepper', title: '수량 조절', note: '증가, 감소 버튼 사이에 값을 보이는 텍스트를 끼워 넣어요' },
      { id: 'input-with-button', title: '입력과 버튼 묶기', note: 'Input과 Button을 나란히 붙여 검색창처럼 보여요' },
    ],
    cases: [
      { id: 'mixed-variant', title: 'variant가 섞이는 경우', note: '테두리 없는 버튼 사이에는 구분선이 필요해요' },
      { id: 'vertical', title: '세로로 놓이는 경우', note: 'orientation이 vertical이면 위아래로 테두리가 이어져요' },
      { id: 'disabled-item', title: '일부만 비활성인 경우', note: '비활성 버튼도 자리와 테두리는 그대로 유지해요' },
      { id: 'narrow-screen', title: '좁은 화면', note: 'w-fit이라 내용 너비만큼만 차지하고 줄바꿈되지 않아요' },
    ],
    verified: false,
  },
  {
    id: 'context-menu',
    name: 'Context Menu',
    aliases: ['우클릭 메뉴', '컨텍스트 메뉴', 'right click', '컨텍스트'],
    category: 'actions',
    status: 'stable',
    addedIn: 'v0.16.0',
    changedIn: 'v0.32.0',
    purpose: '우클릭한 자리에서 그 대상에 대한 동작을 고르게 해요. 항상 눌러야 여는 Dropdown Menu와 달리, 마우스 오른쪽 버튼(또는 롱프레스)이 여는 자리를 정해요.',
    verified: true,
    whenToUse: [
      '표 행이나 카드처럼 대상 위에서 우클릭(또는 롱프레스)으로 그 대상의 동작을 고르게 할 때 써요.',
    ],
    whenNotToUse: [
      '다른 곳에서 닿을 수 없는 동작을 우클릭에만 두지 않아요. 같은 동작을 더보기 버튼 등에도 둬요.',
    ],
    accessibility: [
      '우클릭은 발견하기 어려운 통로라, 같은 동작을 키보드로 닿는 다른 자리(더보기 버튼 등)에도 둬요.',
      '목록과 항목의 역할과 키보드 이동은 Radix ContextMenu가 맡아요.',
    ],
    related: [
      { id: 'dropdown-menu', why: '눌러서 여는 같은 Item 규칙의 메뉴' },
    ],
    anatomy: [
      {
        part: 'trigger',
        label: 'Trigger',
        note: '목록은 bg-popover, 테두리, radius-md, z-popover. 항목은 text-label-2-medium, 포커스 bg-accent, 위험한 항목 text-destructive',
      },
    ],
    properties: [
      {
        name: 'state',
        title: 'State',
        description: '트리거의 상호작용 상태를 나타내요. 열림은 우클릭해야만 보이는 값이라 이 격자에는 없어요. Usage에서 실제로 우클릭해서 봐요.',
        display: 'grid',
        options: [
          { value: 'default' },
          { value: 'hover', note: '포인터가 올라간 동안' },
          { value: 'disabled', note: '지금 열 수 없음' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'not-only-affordance',
        title: 'Not the only way in',
        body: '우클릭은 존재를 몰라도 되는 사용자가 없어야 해요. Context Menu가 제공하는 동작은 같은 화면의 다른 곳(더보기 버튼 등)에서도 닿을 수 있어야 해요. 발견하기 어려운 유일한 통로로 두지 않아요.',
        do: ['우클릭 메뉴가 여는 동작을 다른 명시적 버튼으로도 제공해요'],
        dont: ['우클릭 메뉴에만 있고 다른 곳에서는 닿을 수 없는 동작을 두지 않아요'],
      },
      {
        id: 'behavior',
        title: 'Behavior',
        body: '우클릭(또는 롱프레스)하면 그 좌표에 목록이 떠요. 항목은 Dropdown Menu와 같은 Item 규칙을 그대로 쓰고, 위험한 항목은 구분선 아래로 모아요.',
      },
    ],
    usage: [
      { id: 'row-actions', title: '표 행 동작', note: '표의 한 행을 우클릭하면 그 행에 대한 동작이 떠요.' },
      { id: 'card-actions', title: '카드 동작', note: '카드 전체를 우클릭 영역으로 삼아요.' },
    ],
    cases: [
      { id: 'disabled-target', title: '동작이 없는 대상', note: '우클릭해도 열 동작이 없는 대상에는 Context Menu 자체를 달지 않아요. 열리는데 안이 비어 있으면 안 돼요.' },
    ],
  },
  {
    id: 'dropdown-menu',
    name: 'Dropdown Menu',
    aliases: ['드롭다운', '메뉴', '더보기', 'menu', 'kebab', '케밥'],
    category: 'actions',
    status: 'stable',
    addedIn: 'v0.8.0',
    changedIn: 'v0.32.0',
    purpose: '한 자리에서 여러 동작을 고르게 해요. 값을 고르는 자리에는 Select를 써요.',
    whenToUse: [
      '표 행의 더보기, 페이지 헤더의 보조 동작, 계정 메뉴처럼 동작 넷 이상을 한 자리에 접을 때 써요.',
    ],
    whenNotToUse: [
      '값을 고르는 자리에는 Select를 써요.',
      '항목이 셋 이하면 버튼을 나란히 둬요.',
    ],
    accessibility: [
      '목록과 항목의 역할, 화살표 이동, Escape로 닫기는 Radix DropdownMenu가 맡아요. 기본이 modal이라 열린 동안 뒤 화면은 읽히지 않아요.',
    ],
    related: [
      { id: 'select', why: '값을 고를 때' },
      { id: 'button', why: '항목이 셋 이하일 때' },
      { id: 'context-menu', why: '대상 위에서 우클릭으로 열 때' },
    ],
    anatomy: [
      {
        part: 'trigger',
        label: 'Trigger',
        note: '목록은 bg-popover, 테두리, radius-md, z-popover. 항목은 text-label-2-medium, 포커스 bg-accent, 위험한 항목 text-destructive, 구분선 bg-border',
      },
    ],
    properties: [
      {
        name: 'state',
        title: 'State',
        description: '트리거의 상호작용 상태를 나타내요. 열림, 정렬은 열려야만 보이는 값이라 이 격자에는 없어요. Usage에서 실제로 눌러서 봐요.',
        display: 'grid',
        options: [
          { value: 'default' },
          { value: 'hover', note: '포인터가 올라간 동안' },
          { value: 'focus', note: '키보드 포커스. 항상 보여야 해요' },
          { value: 'disabled', note: '지금 열 수 없음' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'select-for-values',
        title: 'Select for values',
        body: '값을 고르는 자리에는 Dropdown Menu 대신 Select를 써요. Dropdown Menu의 항목은 눌리는 순간 실행되고 메뉴가 닫혀요.',
        do: ['상태나 분류처럼 값을 고르는 자리에는 Select를 써요', '삭제, 수정처럼 동작을 실행하는 자리에는 Dropdown Menu를 써요'],
        dont: ['값을 고르는 용도로 Dropdown Menu를 쓰지 않아요'],
      },
      {
        id: 'destructive-grouping',
        title: 'Destructive grouping',
        body: '위험한 항목은 구분선 아래로 모으고 text-destructive를 써요. 일반 동작 사이에 섞여 있으면 실수로 누르기 쉬워요.',
        do: ['위험한 항목을 구분선 아래로 모아요', '위험한 항목에 text-destructive를 써요'],
        dont: ['위험한 항목을 일반 항목 사이에 섞어 두지 않아요'],
      },
      {
        id: 'few-items-buttons',
        title: 'Few items, buttons',
        body: '항목이 셋 이하면 Dropdown Menu 대신 버튼을 나란히 두는 편이 나아요. 누르는 수가 하나 줄고 선택지가 바로 보여요.',
        do: ['항목이 셋 이하면 버튼을 나란히 둬요'],
        dont: ['항목이 둘뿐인데 그것을 감추려고 Dropdown Menu로 접지 않아요'],
      },
      {
        id: 'behavior',
        title: 'Behavior',
        body: '누르면 트리거 아래에 목록이 떠요. 위험한 항목은 구분선 아래로 모아요. Select와 달리 고른 항목에 Check 표시가 남지 않아요. 값을 고르는 것이 아니라 동작을 실행하는 것이고, 실행되면 메뉴가 닫혀요. Radix DropdownMenu는 기본이 modal이라 열린 목록은 구조도 무대에 담지 않아요.',
      },
    ],
    usage: [
      { id: 'row-actions', title: '표 행의 더보기', note: '행마다 반복되는 동작을 아이콘 버튼 뒤에 모아요' },
      { id: 'page-header-actions', title: '페이지 헤더의 보조 동작', note: '주 동작 옆에 부수적인 동작을 모아요. align="end"로 오른쪽 끝에 맞춰요' },
      { id: 'bulk-actions', title: '대량 작업', note: '선택한 행에 적용할 동작을 모아요' },
      { id: 'account-menu', title: '계정 메뉴', note: '설정, 로그아웃처럼 계정에 관한 동작을 모아요' },
    ],
    cases: [
      { id: 'many-items', title: '항목이 아주 많은 경우', note: '목록이 뷰포트를 넘으면 목록 안에서 스크롤돼요' },
      { id: 'bottom-of-screen', title: '화면 아래쪽에서 열리는 경우', note: '자리가 없으면 위쪽으로 뒤집혀 열려요' },
      { id: 'destructive-only', title: '위험 항목만 있는 경우', note: '구분선 없이 항목 전체가 text-destructive를 써요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '트리거가 줄어들지 않고 목록 너비는 트리거와 무관하게 유지돼요' },
    ],
    verified: true,
  },
  {
    id: 'menubar',
    name: 'Menubar',
    aliases: ['메뉴바', '상단 메뉴', 'menu bar'],
    category: 'actions',
    status: 'stable',
    addedIn: 'v0.16.0',
    changedIn: 'v0.32.0',
    purpose: '가로로 늘어선 메뉴 묶음을 제공해요. 데스크톱 앱의 File/Edit/View 같은 자리예요.',
    verified: true,
    whenToUse: [
      '데스크톱 앱의 File, Edit, View처럼 가로로 늘어선 최상위 메뉴 서너 개를 둘 때 써요.',
    ],
    whenNotToUse: [
      '최상위 메뉴가 서너 개를 넘으면 메뉴를 늘리지 말고 화면 구조를 다시 정해요.',
    ],
    accessibility: [
      '메뉴 사이 이동과 하위 목록의 키보드 동작은 Radix Menubar가 맡아요.',
      '값을 켜고 끄는 항목은 CheckboxItem으로 체크 상태를 함께 알려요.',
    ],
    related: [
      { id: 'dropdown-menu', why: '메뉴 하나만 열면 될 때' },
    ],
    anatomy: [
      {
        part: 'trigger',
        label: 'Trigger',
        note: '목록은 bg-popover, 테두리, radius-md, z-popover. 항목은 Dropdown Menu와 같은 text-label-2-medium, 포커스 bg-accent, 위험한 항목 text-destructive',
      },
    ],
    properties: [
      {
        name: 'state',
        title: 'State',
        description: '트리거의 상호작용 상태를 나타내요. 열림은 눌러야만 보이는 값이라 이 격자에는 없어요. Usage에서 실제로 눌러서 봐요.',
        display: 'grid',
        options: [
          { value: 'default' },
          { value: 'hover', note: '포인터가 올라간 동안' },
          { value: 'disabled', note: '지금 열 수 없음' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'few-top-level-menus',
        title: 'Few top-level menus',
        body: '가로로 늘어선 메뉴가 많아지면 한 화면에서 훑어보기 어려워요. 최상위 메뉴는 서너 개 안으로 둬요. 더 필요하면 하위 메뉴가 아니라 화면 구조 자체를 다시 생각해요.',
        do: ['최상위 메뉴를 서너 개 안으로 둬요'],
        dont: ['최상위 메뉴를 여러 줄로 늘어놓지 않아요'],
      },
      {
        id: 'behavior',
        title: 'Behavior',
        body: '가로로 늘어선 트리거 각각이 하나의 메뉴를 열고, 열리면 트리거 아래에 목록이 떠요. 값을 켜고 끄는 항목은 CheckboxItem으로 왼쪽에 체크 표시를 둬요.',
      },
    ],
    usage: [
      { id: 'app-shell', title: '앱 셸 메뉴바', note: 'File, Edit, View 세 메뉴로 데스크톱 앱 스타일의 상단 메뉴바를 구성해요.' },
    ],
    cases: [
      { id: 'disabled-menu', title: '지금 쓸 수 없는 항목', note: '문서가 없어 저장할 게 없을 때는 File 메뉴 자체가 아니라 그 안의 저장 항목만 비활성화해요.' },
    ],
  },
  {
    id: 'toggle',
    name: 'Toggle',
    aliases: ['토글', '토글 그룹', 'toggle group', '세그먼트', 'segmented control', '눌린 버튼'],
    category: 'actions',
    status: 'stable',
    addedIn: 'v0.12.0',
    changedIn: 'v0.32.0',
    purpose:
      '지금 보고 있는 것에 서식이나 필터를 켜요. 설정을 켜고 그 자리에서 저장하는 Switch와 달라요.',
    whenToUse: [
      '서식 도구, 보기 전환처럼 지금 보고 있는 것에 서식이나 필터를 켜고 끌 때 써요.',
    ],
    whenNotToUse: [
      '설정을 켜고 그 자리에서 저장하면 Switch를 써요.',
      '저장 버튼이 있는 설정 화면에는 쓰지 않아요.',
    ],
    accessibility: [
      '눌린 상태는 Radix가 aria-pressed와 data-state="on"으로 알려요.',
      '아이콘만 두면 aria-label이나 화면에서 감춘 글자로 이름을 줘요.',
    ],
    related: [
      { id: 'toggle-group', why: 'Toggle 여러 개를 한 단위로 묶을 때' },
      { id: 'switch', why: '설정을 즉시 저장할 때' },
    ],
    anatomy: [
      {
        part: 'container',
        label: 'Container',
        note: '높이는 Button과 같은 control 토큰, 모서리는 radius-md, 켜지면 bg-accent',
      },
      { part: 'icon', label: 'Icon', note: '아이콘 size-4, 라벨과 gap-2', optional: true },
      { part: 'label', label: 'Label', note: 'text-label-1-medium', optional: true },
      {
        part: 'group-container',
        label: 'Group Container',
        note: '여러 Toggle Group Item을 가로로 늘어놓고, 폭이 모자라면 다음 줄로 넘겨요. 항목 사이 간격은 gap-1',
        optional: true,
      },
    ],
    properties: [
      {
        name: 'variant',
        title: 'Variant',
        description: '쉬고 있을 때 테두리를 보일지 정해요. 표 위의 도구 줄처럼 밀도가 높은 자리에는 테두리를 두지 않아요.',
        display: 'row',
        options: [
          { value: 'default', note: '기본. 쉬고 있을 때는 배경도 테두리도 없어요' },
          { value: 'outline', note: '눌러야 하는 자리라는 것을 쉬고 있을 때도 보여요' },
        ],
      },
      {
        name: 'size',
        title: 'Size',
        description: '같은 줄에 놓이는 컨트롤과 높이를 맞춰요. Button과 같은 control 토큰을 써요.',
        display: 'row',
        options: [
          { value: 'sm', note: '표 위의 도구 줄' },
          { value: 'default', note: '기본' },
          { value: 'lg', note: '화면 위쪽의 보기 전환처럼 손이 자주 가는 자리' },
        ],
      },
      {
        name: 'state',
        title: 'State',
        description: '눌려 있는지와 상호작용을 나타내요. 켜진 모습은 Radix가 붙이는 data-state="on"이에요.',
        display: 'grid',
        options: [
          { value: 'default', note: '기본. 꺼져 있어요' },
          { value: 'hover', note: '마우스가 올라온 상태' },
          { value: 'on', note: '켜져 있어요' },
          { value: 'focus', note: '키보드 포커스. 항상 보여야 해요' },
          { value: 'disabled', note: '켜고 끌 수 없음' },
        ],
      },
      {
        name: 'layout',
        title: 'Layout',
        description: '홀로 서는지 묶이는지, 묶인다면 몇 개까지 켜지는지 정해요.',
        display: 'grid',
        options: [
          { value: 'single', note: '홀로 선 Toggle 하나' },
          { value: 'group-single', note: '묶음에서 하나만 켜져요. 보기 전환' },
          { value: 'group-multiple', note: '묶음에서 여럿이 함께 켜져요. 서식 도구' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'distinguish-switch',
        title: 'Distinguish from Switch',
        body: 'Switch는 설정을 켜고 그 자리에서 저장돼요. Toggle은 지금 보고 있는 것에 서식이나 필터를 걸어요. 저장 버튼이 따로 있는 설정 화면이면 Switch를 써요.',
        do: ['서식, 필터처럼 지금 보이는 것을 바꿀 때 Toggle을 써요', '저장이 따로 필요한 설정에는 Switch를 써요'],
        dont: ['저장 버튼이 있는 설정 화면에 Toggle을 쓰지 않아요'],
      },
      {
        id: 'group-vs-tabs',
        title: 'Toggle Group vs Tabs',
        body: 'Tabs는 화면의 내용을 통째로 갈아 끼워요. Toggle Group은 같은 내용을 다르게 보이거나 걸러 낼 뿐 내용 자체를 바꾸지 않아요.',
        do: ['같은 데이터를 다른 형태로 보이거나 거를 때 Toggle Group을 써요'],
        dont: ['서로 다른 화면을 전환하는 데 Toggle Group을 쓰지 않아요'],
      },
      {
        id: 'name-icon-only',
        title: 'Name icon-only toggles',
        body: '아이콘만 두면 스크린 리더가 아무것도 읽지 못해요. aria-label이나 화면에서 감춘 글자로 이름을 함께 둬요.',
        do: ['아이콘만 있는 Toggle과 Toggle Group Item에 aria-label을 붙여요'],
        dont: ['이름 없이 아이콘만 남기지 않아요'],
      },
      {
        id: 'decide-empty-single',
        title: 'Decide whether group-single can be empty',
        body: 'Radix는 켜진 항목을 다시 눌러 끄는 것을 막지 않아요. 목록 보기처럼 반드시 하나가 켜져 있어야 하는 자리에서는 값이 비지 않게 쓰는 쪽에서 붙잡아요.',
        do: ['반드시 하나가 필요한 묶음은 onValueChange에서 빈 값을 막아요'],
        dont: ['빈 값을 허용해도 되는지 확인하지 않고 group-single을 쓰지 않아요'],
      },
      {
        id: 'behavior',
        title: 'Behavior',
        body: '누르면 Radix가 data-state="on"을 붙이고 배경이 accent로 바뀌어요.',
      },
    ],
    usage: [
      { id: 'view-switcher', title: '목록, 격자 보기 전환', note: 'group-single로 하나만 켜지게 해요. 아이콘만으로도 뜻이 통해 라벨을 생략할 때가 많아요' },
      { id: 'formatting-toolbar', title: '서식 도구', note: 'group-multiple로 굵게, 기울임처럼 함께 켤 수 있는 값을 묶어요' },
      { id: 'period-filter', title: '기간 필터', note: "group-single로 '오늘', '이번 주', '이번 달' 중 하나를 골라요" },
      { id: 'column-picker', title: '표시할 열 고르기', note: 'group-multiple로 표에서 보일 열을 여러 개 함께 켜요' },
    ],
    cases: [
      { id: 'icon-only', title: '아이콘만 있는 경우', note: 'aria-label이 없으면 스크린리더에서 이름 없는 버튼이 돼요' },
      { id: 'empty-value', title: '값이 비는 경우', note: 'group-single에서 켜진 항목을 다시 누르면 값이 비어요. 막으려면 쓰는 쪽에서 붙잡아요' },
      { id: 'many-items', title: '항목이 많은 경우', note: '한 줄에 다 들어가지 않으면 줄바꿈돼요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '묶음 폭이 컨테이너를 넘지 않고 줄바꿈돼요' },
    ],
    verified: false,
  },
  {
    id: 'toggle-group',
    name: 'Toggle Group',
    aliases: ['토글 그룹', '세그먼트', 'segmented control', '보기 전환'],
    category: 'actions',
    status: 'stable',
    addedIn: 'v0.24.0',
    changedIn: 'v0.32.0',
    purpose:
      'Toggle 여러 개를 하나의 단위로 묶어요. type이 single이면 그 안에서 하나만, multiple이면 여럿이 함께 켜져요. 낱개로 켜고 끄면 충분한 자리는 Toggle을 직접 써요.',
    whenToUse: [
      '목록과 격자 보기 전환, 기간 필터, 표시할 열 고르기처럼 Toggle 여러 개를 한 단위로 묶을 때 써요.',
    ],
    whenNotToUse: [
      '서로 다른 화면을 바꿔 보이면 Tabs를 써요.',
      '하나씩 켜고 끄면 충분하면 Toggle을 직접 써요.',
    ],
    accessibility: [
      '묶음 안 이동과 눌린 상태는 Radix ToggleGroup이 맡아요.',
      '아이콘만 있는 항목에는 aria-label로 이름을 줘요.',
    ],
    related: [
      { id: 'toggle', why: '낱개로 켜고 끌 때' },
      { id: 'tabs', why: '화면의 내용을 통째로 바꿀 때' },
      { id: 'button-group', why: '누르면 실행되고 끝날 때' },
    ],
    anatomy: [
      {
        part: 'group',
        label: 'Group',
        note: '항목을 가로로 늘어놓고 gap-1 간격을 둬요. w-fit이라 넓은 자리에서는 한 줄로 서고, 부모가 좁아지면 flex-wrap으로 다음 줄로 넘어가요',
      },
      {
        part: 'item',
        label: 'Item',
        note: 'Toggle과 같은 모양. 높이는 control 토큰, 모서리는 radius-md',
      },
    ],
    properties: [
      {
        name: 'type',
        title: 'Type',
        description: '묶음 안에서 몇 개까지 켜질 수 있는지 정해요.',
        display: 'row',
        options: [
          { value: 'single', note: '하나만 켜져요. 보기 전환, 기간 필터' },
          { value: 'multiple', note: '여럿이 함께 켜져요. 서식 도구, 표시할 열' },
        ],
      },
      {
        name: 'variant',
        title: 'Variant',
        description: '쉬고 있을 때 테두리를 보일지 정해요. 항목마다 다르게 주지 않고 묶음 전체에 줘요.',
        display: 'row',
        options: [
          { value: 'default', note: '기본. 쉬고 있을 때는 배경도 테두리도 없어요' },
          { value: 'outline', note: '눌러야 하는 자리라는 것을 쉬고 있을 때도 보여요' },
        ],
      },
      {
        name: 'size',
        title: 'Size',
        description: '같은 줄에 놓이는 컨트롤과 높이를 맞춰요. Toggle과 같은 control 토큰을 써요.',
        display: 'row',
        options: [
          { value: 'sm', note: '표 위의 도구 줄' },
          { value: 'default', note: '기본' },
          { value: 'lg', note: '화면 위쪽의 보기 전환처럼 손이 자주 가는 자리' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'shared-size',
        title: 'Shared size',
        body: '묶음 안에서 크기를 통일해요. 항목마다 크기가 다르면 한 덩어리로 보이지 않아요. ToggleGroup에 준 variant, size를 항목이 그대로 물려받게 두고, 항목마다 따로 주지 않아요.',
        do: ['variant, size는 ToggleGroup 하나에만 줘요'],
        dont: ['같은 묶음 안의 항목마다 다른 variant, size를 직접 주지 않아요'],
      },
      {
        id: 'group-vs-tabs',
        title: 'Toggle Group vs Tabs',
        body: 'Tabs는 화면의 내용을 통째로 갈아 끼워요. Toggle Group은 같은 내용을 다르게 보이거나 걸러 낼 뿐 내용 자체를 바꾸지 않아요.',
        do: ['같은 데이터를 다른 형태로 보이거나 거를 때 Toggle Group을 써요'],
        dont: ['서로 다른 화면을 전환하는 데 Toggle Group을 쓰지 않아요'],
      },
      {
        id: 'decide-empty-single',
        title: 'Empty single selection',
        body: 'single이 빌 수 있는지 정해 둬요. Radix는 켜진 항목을 다시 눌러 끄는 것을 막지 않아요. 목록 보기처럼 반드시 하나가 켜져 있어야 하는 자리에서는 값이 비지 않게 쓰는 쪽에서 붙잡아요.',
        do: ['반드시 하나가 필요한 묶음은 onValueChange에서 빈 값을 막아요'],
        dont: ['빈 값을 허용해도 되는지 확인하지 않고 type="single"을 쓰지 않아요'],
      },
      {
        id: 'name-icon-only',
        title: 'Icon-only items',
        body: '아이콘만 있는 항목에 이름을 줘요. 아이콘만 두면 스크린 리더가 아무것도 읽지 못해요. aria-label이나 화면에서 감춘 글자로 이름을 함께 둬요.',
        do: ['아이콘만 있는 Toggle Group Item에 aria-label을 붙여요'],
        dont: ['이름 없이 아이콘만 남기지 않아요'],
      },
      {
        id: 'behavior',
        title: 'Behavior',
        body: 'variant와 size는 묶음에서 물려받고, 항목이 직접 주면 그 값이 이겨요. 켜진 항목에는 Radix가 data-state="on"을 붙여요.',
      },
    ],
    usage: [
      { id: 'view-switcher', title: '목록, 격자 보기 전환', note: "type='single'로 하나만 켜지게 해요. 아이콘만으로도 뜻이 통해 라벨을 생략할 때가 많아요" },
      { id: 'formatting-toolbar', title: '서식 도구', note: "type='multiple'로 굵게, 기울임처럼 함께 켤 수 있는 값을 묶어요" },
      { id: 'period-filter', title: '기간 필터', note: "type='single'로 '오늘', '이번 주', '이번 달' 중 하나를 골라요" },
      { id: 'column-picker', title: '표시할 열 고르기', note: "type='multiple'로 표에서 보일 열을 여러 개 함께 켜요" },
    ],
    cases: [
      { id: 'icon-only', title: '아이콘만 있는 경우', note: 'aria-label이 없으면 스크린리더에서 이름 없는 버튼이 돼요' },
      { id: 'empty-value', title: '값이 비는 경우', note: "type='single'에서 켜진 항목을 다시 누르면 값이 비어요. 막으려면 쓰는 쪽에서 붙잡아요" },
      { id: 'many-items', title: '항목이 많은 경우', note: '한 줄에 다 들어가지 않으면 줄바꿈돼요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '묶음 폭이 컨테이너를 넘지 않고 줄바꿈돼요' },
    ],
    verified: false,
  },
  {
    id: 'calendar',
    name: 'Calendar',
    aliases: ['달력', '날짜 격자', 'date grid'],
    category: 'inputs',
    status: 'stable',
    addedIn: 'v0.23.0',
    changedIn: 'v0.32.0',
    purpose:
      '날짜 하나 또는 기간을 고르는 달력 그 자체예요. Date Picker가 이 위에 트리거, Popover를 얹어요. Popover로 접어 두지 않고 달력을 화면에 계속 펼쳐 둬야 할 때(예약 가능일 확인, 필터 사이드바)는 이 컴포넌트를 직접 써요.',
    /*
     * Date Picker와 달리 Popover 포털 안에 숨지 않고 무대에 그대로 남는다 —
     * 그래서 지시선을 실제로 그릴 수 있다. 다만 요일 줄과 날짜 격자는 한
     * table 안에서 thead·tbody로만 나뉘어 서로 다른 DOM 경계가 없다 — 두
     * 부위로 쪼개려면 Calendar 안에 임의 개수의 data-anatomy 통로를
     * 늘려야 하는데, 그 대가로 실제로 얻는 것은 '요일 줄'과 '격자'를
     * 가리키는 지시선 두 개뿐이다. header(달 이동)와 grid(요일+날짜를
     * 담은 표 전체) 둘로 좁혀 header·gridProps 두 통로만 연다.
     */
    whenToUse: [
      '예약 가능일 확인, 필터 사이드바의 기간처럼 달력을 화면에 계속 펼쳐 둘 때 써요.',
    ],
    whenNotToUse: [
      '입력 칸에서 날짜를 골라 담으면 Date Picker를 써요.',
    ],
    accessibility: [
      '날짜 격자는 role="grid"이고, 화살표, Home, End, PageUp, PageDown이 초점을 옮겨요.',
      '고른 날은 aria-selected, 오늘은 aria-current, 고를 수 없는 날은 aria-disabled로 알려요.',
    ],
    related: [
      { id: 'date-picker', why: '트리거와 Popover 안에 접어 둘 때' },
    ],
    anatomy: [
      {
        part: 'header',
        label: 'Header',
        note: "이전, 다음 달 버튼과 'YYYY년 M월'. 버튼은 원형 아이콘 단추, 라벨은 aria-live=polite로 달이 바뀌면 다시 읽혀요",
      },
      {
        part: 'grid',
        label: 'Grid',
        note: '요일 머리글과 6주×7일 날짜 격자. 오늘은 테두리, 고른 날은 bg-primary, range 가운데는 bg-accent, 고를 수 없는 날은 취소선',
      },
    ],
    properties: [
      {
        name: 'size',
        title: 'Size',
        description: '날짜 칸 한 변의 길이와 글자 크기를 함께 정해요.',
        display: 'row',
        options: [{ value: 'sm' }, { value: 'default' }, { value: 'lg' }],
      },
      {
        name: 'mode',
        title: 'Mode',
        description: '날짜 하나를 고르는지 기간을 고르는지 정해요.',
        display: 'row',
        options: [
          { value: 'single', note: '기본. 날짜 하나를 골라요' },
          { value: 'range', note: '시작과 끝, 두 날짜를 골라요' },
        ],
      },
      {
        name: 'state',
        title: 'State',
        description: '상호작용 상태를 나타내요.',
        display: 'grid',
        options: [
          { value: 'default' },
          { value: 'hover', note: '포인터가 올라간 동안' },
          { value: 'focus', note: '키보드로 짚은 칸. roving tabIndex라 격자 안 한 칸만 이 상태를 가져요' },
          { value: 'disabled', note: 'isDateDisabled로 고를 수 없게 막은 날. aria-disabled와 취소선으로 알려요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'today-vs-selected',
        title: 'Today vs selected',
        body: '오늘과 고른 날을 다르게 표시해요. 둘이 같은 모양이면 오늘을 이미 고른 것으로 읽어요.',
        do: ['오늘은 테두리로, 고른 날은 채운 배경으로 나눠요'],
        dont: ['오늘과 고른 날을 같은 채운 배경으로 그리지 않아요'],
      },
      {
        id: 'disabled-reason',
        title: 'Disabled reason',
        body: '고를 수 없는 날은 이유를 알려요. 취소선만 두면 왜 안 되는지 알 수 없어요.',
        do: ['고를 수 없는 날에 이유를 title과 aria-label로 함께 달아요'],
        dont: ['이유 없이 취소선만 긋지 않아요'],
      },
      {
        id: 'range-shows-both-ends',
        title: 'Range shows both ends',
        body: '범위는 시작과 끝, 그 사이를 함께 보여요. 끝 두 날만 표시하면 사이의 날들이 고른 것에 들지 않는 것처럼 읽혀요.',
        do: ['시작과 끝 사이 구간을 옅은 배경으로 이어 그려요'],
        dont: ['시작, 끝 두 날만 채우고 사이는 빈 채로 두지 않아요'],
      },
      {
        id: 'behavior',
        title: 'Behavior',
        body: '날짜 격자는 role=grid이고, WAI-ARIA grid 패턴의 roving tabIndex로 화살표, Home, End, PageUp, PageDown이 초점을 옮겨요.',
      },
    ],
    usage: [
      { id: 'availability-widget', title: '예약 가능일 위젯', note: 'Popover로 접지 않고 항상 펼쳐 둬 바로 고르게 해요' },
      { id: 'filter-sidebar', title: '필터 사이드바의 기간 선택', note: 'range 모드로 시작, 끝을 사이드바에 계속 보여줘요' },
      { id: 'reference-widget', title: '조회 기준일 위젯', note: '대시보드 상단에 고정해 지금 보는 기준일을 알려요' },
    ],
    cases: [
      { id: 'block-before-today', title: '오늘 이전을 막는 경우', note: '고를 수 없는 날에 이유를 함께 달아요' },
      { id: 'range-partial', title: '기간의 시작만 고른 경우', note: '시작 칸만 채워지고 끝은 아직 비어 있어요' },
      { id: 'range-over-a-month', title: '범위가 한 달을 넘는 경우', note: '달을 넘겨야 끝을 볼 수 있어요' },
      { id: 'narrow-screen', title: '좁은 화면', note: 'sm 크기로 격자 전체 폭을 줄여요' },
    ],
    verified: false,
  },
  {
    id: 'checkbox',
    name: 'Checkbox',
    aliases: ['체크박스', '체크', '다중 선택', 'check'],
    category: 'inputs',
    status: 'stable',
    addedIn: 'v0.7.0',
    changedIn: 'v0.32.0',
    purpose: '여러 값 중 하나 이상을 켜고 끄도록 해요. 하나만 고를 수 있으면 Radio를 써요.',
    whenToUse: [
      '표의 행 선택, 약관 동의처럼 여러 값 중 하나 이상을 켜고 끌 때 써요.',
      '저장을 눌러야 반영되는 설정에 써요.',
    ],
    whenNotToUse: [
      '하나만 고를 수 있으면 Radio를 써요.',
      '누르는 즉시 반영되면 Switch를 써요.',
    ],
    accessibility: [
      '라벨 전체를 누를 수 있게 이어요.',
      '오류는 aria-invalid로 알리고, 중간 상태는 일부 선택에만 써요.',
    ],
    related: [
      { id: 'radio', why: '하나만 고를 때' },
      { id: 'switch', why: '즉시 반영될 때' },
      { id: 'field', why: '라벨과 오류를 입력에 이을 때' },
    ],
    anatomy: [
      {
        part: 'box',
        label: 'Box',
        note: 'size-4, 꺼짐 border-input, 켜짐 bg-primary, 모서리 radius-sm. 안쪽 아이콘은 Check 또는 Minus',
      },
      { part: 'label', label: 'Label', note: 'text-body-2-regular. 상자와 함께 눌리는 자리', optional: true },
      {
        part: 'description',
        label: 'Description',
        note: '라벨 아래의 보조 설명. text-muted-foreground / text-caption-1-regular',
        optional: true,
      },
    ],
    properties: [
      {
        name: 'state',
        title: 'State',
        description: '선택 여부와 상호작용을 나타내요.',
        display: 'grid',
        options: [
          { value: 'unchecked' },
          { value: 'checked' },
          {
            value: 'indeterminate',
            note: "일부만 선택됨. '모름'이나 '해당 없음'을 뜻하지 않아요",
          },
          { value: 'hover', note: '포인터가 올라간 동안. 켜진 상자에서는 보이지 않아요' },
          { value: 'focus', note: '키보드 포커스. 항상 보여야 해요' },
          { value: 'disabled', note: '지금 상태를 바꿀 수 없음' },
        ],
      },
      {
        name: 'layout',
        title: 'Layout',
        description: '라벨과 설명을 붙이는 방식을 정해요.',
        display: 'row',
        options: [
          { value: 'standalone', note: '표의 행처럼 라벨이 다른 곳에 이미 있을 때' },
          { value: 'with-label', note: '기본. 라벨 전체가 눌리는 자리예요' },
          { value: 'with-description', note: '라벨만으로 부족할 때 아래에 설명을 더해요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'label-click-target',
        title: 'Label as click target',
        body: '라벨이 있으면 라벨 전체가 누를 수 있는 자리여야 해요. 상자만 누르게 하면 어드민의 조밀한 표에서 맞히기 어려워요.',
        do: ['Checkbox와 라벨 문구를 label 요소로 함께 감싸요', '라벨을 누르면 상자도 함께 반응하는지 확인해요'],
        dont: ['상자만 클릭 영역으로 두고 라벨 문구는 별도 텍스트로 두지 않아요'],
      },
      {
        id: 'indeterminate-meaning',
        title: 'Indeterminate meaning',
        body: "중간 상태는 '일부 선택'에만 써요. '모름'이나 '해당 없음'을 뜻하지 않아요.",
        do: ['표 전체 선택에서 일부 행만 선택되었을 때 중간 상태를 써요'],
        dont: ["'모름'이나 '해당 없음'을 나타내는 데 중간 상태를 쓰지 않아요"],
      },
      {
        id: 'checkbox-vs-radio',
        title: 'Checkbox vs radio',
        body: 'Checkbox와 Radio를 바꿔 쓰지 않아요. 여럿 고를 수 있으면 Checkbox, 하나만 고를 수 있으면 Radio예요.',
        do: ['여럿을 고를 수 있는 목록에는 Checkbox를 써요', '하나만 고를 수 있는 목록에는 Radio를 써요'],
        dont: ['하나만 고를 수 있는 목록에 Checkbox를 쓰지 않아요'],
      },
      {
        id: 'checkbox-vs-switch',
        title: 'Checkbox vs switch',
        body: 'Checkbox와 Switch를 바꿔 쓰지 않아요. 저장을 눌러야 반영되면 Checkbox, 누르는 즉시 반영되면 Switch예요.',
        do: ['저장 버튼이 있는 폼에는 Checkbox를 써요', '누르는 즉시 반영해야 하는 자리에는 Switch를 써요'],
        dont: ['즉시 반영되어야 하는 자리에 저장을 기다리는 Checkbox를 쓰지 않아요'],
      },
      {
        id: 'single-size',
        title: 'Single size',
        body: 'Checkbox는 size 축을 두지 않아요. Checkbox는 한 크기로 충분하고, 크기를 늘리면 옆 글자와의 정렬이 깨져요.',
        do: ['Checkbox를 옆 라벨의 줄 높이에 맞춘 한 크기로 써요'],
        dont: ['Checkbox만 키워 옆 글자와의 정렬을 어긋나게 하지 않아요'],
      },
      {
        id: 'shared-rules',
        title: 'Shared rules',
        body: "Input, Select, Checkbox 셋이 함께 지키는 규칙이에요. 포커스 링은 셋이 같은 모양이에요. 오류는 aria-invalid로 나타내고 색과 문구를 함께 써요. 상태 표현의 자세한 규칙은 Foundations의 State 문서를 따라요.",
      },
      {
        id: 'behavior',
        title: 'Behavior',
        body: '켜지면 Check가, 중간 상태면 Minus가 상자 안에 그려져요.',
      },
    ],
    usage: [
      { id: 'row-select', title: '표의 행 선택', note: '라벨 없이 상자만 두고, 스크린리더용 이름은 따로 붙여요' },
      { id: 'select-all', title: '표 머리의 전체 선택', note: '일부만 선택되었을 때 중간 상태로 나타내요' },
      { id: 'terms-agreement', title: '약관 동의', note: '라벨 전체를 눌러 동의할 수 있어야 해요' },
      { id: 'setting-toggle', title: '설정 켜고 끄기', note: '라벨 아래에 설명을 더해 무엇이 바뀌는지 알려요' },
    ],
    cases: [
      { id: 'multiline-label', title: '라벨이 두 줄 이상', note: '상자는 첫 줄에 맞춰 위쪽에 정렬해요' },
      { id: 'disabled-checked', title: '비활성인데 켜져 있는 경우', note: '색은 흐려지지만 켜진 상태 자체는 그대로 보여요' },
      { id: 'nested-selection', title: '중첩된 선택', note: '하위 항목의 일부만 선택되면 상위는 중간 상태로 나타내요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '라벨이 줄바꿈되어도 상자와의 정렬은 유지돼요' },
    ],
    verified: true,
  },
  {
    id: 'combobox',
    name: 'Combobox',
    aliases: ['콤보박스', '검색 선택', '검색형 셀렉트', 'searchable select', 'autocomplete'],
    category: 'inputs',
    status: 'stable',
    addedIn: 'v0.10.0',
    changedIn: 'v0.32.0',
    purpose: '많은 항목 중에서 검색해 하나 이상을 고르게 해요. Popover 위에 세우고 트리거는 Select와 같은 모양이에요. 항목이 열 개 이하면 Select로 충분해요.',
    /*
     * Search·List·Item·Empty message는 열린 표면 안에서만 존재하고
     * PopoverContent가 document.body로 포털한다 — Popover·Select가 이미
     * 같은 이유로 anatomy를 무대 안에 남는 부위만으로 좁힌 것과 같은
     * 결론이다. stage.querySelector가 포털된 노드를 찾지 못해 지시선을
     * 그릴 수 없으므로, 여기서도 무대 안에 실제로 남는 Trigger·Value
     * 둘만 부위로 둔다.
     */
    whenToUse: [
      '담당자 지정, 태그 선택처럼 열 개가 넘는 항목에서 검색해 하나 이상을 고를 때 써요.',
    ],
    whenNotToUse: [
      '항목이 열 개 이하면 Select를 써요.',
      '고른 값을 폼에 담지 않고 이동하거나 실행하면 Command를 써요.',
    ],
    accessibility: [
      '트리거는 role="combobox"가 아니라 aria-haspopup과 aria-expanded를 가진 버튼이고, 검색 칸이 role="combobox"예요.',
      '목록은 role="listbox", 항목은 role="option"이고, 짚은 항목은 aria-activedescendant가 알려요.',
    ],
    related: [
      { id: 'select', why: '항목이 열 개 이하일 때' },
      { id: 'command', why: '고른 것으로 이동하거나 실행할 때' },
      { id: 'popover', why: '목록이 뜨는 표면' },
    ],
    anatomy: [
      {
        part: 'trigger',
        label: 'Trigger',
        note: '테두리, 높이, 포커스 링은 Select 트리거와 같은 토큰. 오른쪽 끝에 size-4 ChevronDown',
      },
      {
        part: 'value',
        label: 'Value',
        note: 'single은 고른 항목의 문구, multiple은 항목마다 지우기 버튼이 붙은 Badge. 비었으면 자리표시자. 글자는 text-body-2-regular, sm은 text-body-3-regular',
      },
    ],
    properties: [
      {
        name: 'size',
        title: 'Size',
        description: '트리거의 높이를 정해요. sm은 글자도 14px로 작아져요. 같은 줄에 놓이는 컨트롤끼리는 크기를 맞춰요.',
        display: 'row',
        options: [
          { value: 'sm', note: '글자 14px' },
          { value: 'default', note: '글자 16px' },
          { value: 'lg', note: '글자 16px' },
        ],
      },
      {
        name: 'state',
        title: 'State',
        description: '상호작용 상태를 나타내요.',
        display: 'grid',
        options: [
          { value: 'default' },
          { value: 'hover', note: '포인터가 올라간 동안' },
          { value: 'focus', note: '키보드 포커스. 항상 보여야 해요' },
          { value: 'disabled', note: '지금 선택을 바꿀 수 없음' },
          { value: 'invalid', note: 'aria-invalid로 나타내요. 테두리 색과 문구를 함께 써요' },
        ],
      },
      {
        name: 'layout',
        title: 'Layout',
        description:
          '하나만 고르는지 여럿을 고르는지를 정해요. layout이라는 이름의 prop은 없어요. multiple prop이 이 축을 갈라요.',
        display: 'row',
        options: [
          { value: 'single', note: '기본. 고른 항목의 문구가 트리거에 보여요' },
          { value: 'multiple', note: '고른 항목이 트리거 안에 Badge로 쌓여요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'select-vs-combobox',
        title: 'Select vs Combobox',
        body: '항목이 열 개를 넘으면 Select 대신 Combobox를 써요. 그 아래에서는 검색 칸이 오히려 한 단계를 더해요.',
        do: ['항목이 열 개를 넘으면 Combobox를 써요', '항목이 적으면 Select로 충분해요'],
        dont: ['항목이 몇 개뿐인데 검색 칸부터 앞세우지 않아요'],
      },
      {
        id: 'substring-match',
        title: 'Substring match',
        body: "포함으로 걸러요. 앞글자만 맞추면 '김하나'를 '하나'로 찾을 수 없어요.",
        do: ['문구 중간에 있는 일치도 찾아내요', '대소문자를 가리지 않아요'],
        dont: ['앞글자만 맞추는 거르기를 쓰지 않아요'],
      },
      {
        id: 'empty-result-guidance',
        title: 'Empty result guidance',
        body: '결과가 없을 때 할 일을 알려요. 빈 목록만 남기지 않고 무엇을 할 수 있는지 적어요.',
        do: ['검색어를 바꿔 보라는 안내를 함께 보여요'],
        dont: ['빈 목록만 남기고 다음 행동을 알리지 않아요'],
      },
      {
        id: 'reversible-selection',
        title: 'Reversible selection',
        body: '고른 것을 되돌릴 수 있게 해요. 여럿 고르는 경우 각 항목에 지우는 자리를 둬요.',
        do: ['multiple에서 각 Badge에 지우는 버튼을 둬요'],
        dont: ['고른 항목을 지울 방법 없이 쌓아 두지 않아요'],
      },
      {
        id: 'behavior',
        title: 'Behavior',
        body: '누르면 트리거 아래에 검색 칸과 걸러진 목록이 떠요. 검색 칸에서 위아래 화살표로 항목을 옮기고 Enter로 고르며 Escape로 닫아요. 목록은 role=listbox, 항목은 role=option이고, 지금 짚은 항목은 검색 칸의 aria-activedescendant가 알려요. ChevronDown은 열림 여부와 무관하게 늘 보여요. multiple에서는 고른 항목마다 Badge가 쌓이고, Badge의 지우기 버튼으로 하나씩 뺄 수 있어요.',
      },
    ],
    usage: [
      { id: 'assignee', title: '담당자 지정', note: '팀원이 많아 스크롤보다 검색이 빠른 자리에 써요' },
      { id: 'tag-select', title: '태그 선택', note: 'multiple로 여러 태그를 함께 골라요' },
      { id: 'product-search', title: '상품 검색', note: '이름 일부만 알아도 찾을 수 있어요' },
      { id: 'org-select', title: '소속 조직 선택', note: '조직이 계층 없이 평평하게 많을 때 써요' },
    ],
    cases: [
      { id: 'no-results', title: '결과가 없는 경우', note: '검색어를 바꿔 보라는 안내를 함께 보여요' },
      { id: 'many-options', title: '항목이 아주 많은 경우', note: '목록이 뷰포트를 넘으면 목록 안에서 스크롤돼요' },
      { id: 'many-selected', title: '고른 것이 많은 경우', note: 'Badge가 늘어나며 트리거가 여러 줄로 늘어나요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '트리거 폭이 줄어도 Badge는 줄바꿈되어 잘리지 않아요' },
      {
        id: 'wide-trigger',
        title: '넓은 입력칸',
        note: '목록 폭은 입력칸 폭을 따라요. 입력칸이 좁아도 w-72 아래로는 줄지 않아 긴 이름이 꺾이지 않아요',
      },
    ],
    verified: false,
  },
  {
    id: 'date-picker',
    name: 'Date Picker',
    aliases: ['날짜 선택', '달력', '기간 선택', 'calendar', 'date range'],
    category: 'inputs',
    status: 'stable',
    addedIn: 'v0.10.0',
    changedIn: 'v0.32.0',
    purpose:
      '달력에서 날짜 하나 또는 기간을 고르게 해요. Popover 위에 Calendar를 놓고, 트리거는 Select와 같은 모양이에요.',
    /*
     * Month header·Weekday row·Day grid·Day는 열린 표면 안에서만 존재하고
     * PopoverContent가 document.body로 포털한다 — Combobox의 Search·List·
     * Item·Empty message와 같은 이유로 stage.querySelector가 닿지 못해
     * 지시선을 그릴 수 없다. 무대 안에 실제로 남는 Trigger·Value 둘만
     * 부위로 둔다.
     */
    whenToUse: [
      '기간 필터, 만료일, 예약일처럼 입력 칸에서 날짜 하나나 기간을 고를 때 써요.',
    ],
    whenNotToUse: [
      '달력을 화면에 계속 펼쳐 두면 Calendar를 직접 써요.',
    ],
    accessibility: [
      '트리거는 aria-haspopup과 aria-expanded로 열림을 알리고, 열린 표면은 role="dialog"예요.',
      '달력의 키보드 이동은 Calendar의 grid 규칙을 그대로 써요.',
    ],
    related: [
      { id: 'calendar', why: '달력 자체' },
      { id: 'popover', why: '달력이 뜨는 표면' },
      { id: 'select', why: '같은 모양의 트리거' },
    ],
    anatomy: [
      {
        part: 'trigger',
        label: 'Trigger',
        note: '테두리, 높이, 포커스 링은 Select 트리거와 같은 토큰. 오른쪽 끝에 size-4 CalendarDays',
      },
      {
        part: 'value',
        label: 'Value',
        note: 'single은 \'YYYY-MM-DD\', range는 시작과 끝을 \'–\'로 이은 값. 비었으면 자리표시자. 글자는 text-body-2-regular, sm은 text-body-3-regular',
      },
    ],
    properties: [
      {
        name: 'size',
        title: 'Size',
        description: '트리거의 높이와 달력 날짜 칸의 크기를 함께 정해요. sm은 트리거 글자도 14px로 작아져요. 같은 줄에 놓이는 컨트롤끼리는 크기를 맞춰요.',
        display: 'row',
        options: [
          { value: 'sm', note: '글자 14px' },
          { value: 'default', note: '글자 16px' },
          { value: 'lg', note: '글자 16px' },
        ],
      },
      {
        name: 'state',
        title: 'State',
        description: '상호작용 상태를 나타내요.',
        display: 'grid',
        options: [
          { value: 'default' },
          { value: 'hover', note: '포인터가 올라간 동안' },
          { value: 'focus', note: '키보드 포커스. 항상 보여야 해요' },
          { value: 'disabled', note: '지금 선택을 바꿀 수 없음' },
          { value: 'invalid', note: 'aria-invalid로 나타내요. 테두리 색과 문구를 함께 써요' },
        ],
      },
      {
        name: 'layout',
        title: 'Layout',
        description: '날짜 하나를 고르는지 기간을 고르는지를 정해요.',
        display: 'row',
        options: [
          { value: 'single', note: '기본. 날짜 하나를 골라요' },
          { value: 'range', note: '시작과 끝, 두 날짜를 골라요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'format-as-placeholder',
        title: 'Format as placeholder',
        body: "형식을 자리표시자로 알려요. 'YYYY-MM-DD'처럼 어떤 모양으로 적는지 미리 보여요.",
        do: ["자리표시자에 실제 날짜 형식('YYYY-MM-DD')을 그대로 써요"],
        dont: ["'날짜 선택'처럼 형식을 알리지 않는 자리표시자를 쓰지 않아요"],
      },
      {
        id: 'today-vs-selected',
        title: 'Today vs selected',
        body: '오늘과 고른 날을 다르게 표시해요. 둘이 같은 모양이면 오늘을 이미 고른 것으로 읽어요.',
        do: ['오늘은 테두리로, 고른 날은 채운 배경으로 나눠요'],
        dont: ['오늘과 고른 날을 같은 채운 배경으로 그리지 않아요'],
      },
      {
        id: 'disabled-reason',
        title: 'Disabled reason',
        body: '고를 수 없는 날은 이유를 알려요. 흐리게만 두면 왜 안 되는지 알 수 없어요.',
        do: ['고를 수 없는 날에 이유를 title과 aria-label로 함께 달아요'],
        dont: ['이유 없이 흐리게만 두지 않아요'],
      },
      {
        id: 'range-shows-both-ends',
        title: 'Range shows both ends',
        body: '범위는 시작과 끝을 함께 보여요. 하나만 고른 중간 상태에서 무엇을 더 골라야 하는지 알려요.',
        do: ['시작만 골랐으면 종료일을 고르라고 트리거에 알려요'],
        dont: ['시작만 고른 채로 아무 안내 없이 값 자리를 비워 두지 않아요'],
      },
      {
        id: 'behavior',
        title: 'Behavior',
        body: '누르면 트리거 아래에 달력이 떠요. range에서 시작만 골랐으면 값 뒤에 \'종료일을 고르세요\'가 이어 붙어요.',
      },
    ],
    usage: [
      { id: 'period-filter', title: '기간 필터', note: 'range로 시작일과 종료일을 함께 골라요' },
      { id: 'expiry-date', title: '만료일 설정', note: '오늘 이전 날짜는 고를 수 없게 막아요' },
      { id: 'reservation-date', title: '예약일', note: '오늘과 다가올 날짜 중에서 골라요' },
      { id: 'reference-date', title: '조회 기준일', note: '단일 날짜로 화면의 기준 시점을 정해요' },
    ],
    cases: [
      { id: 'block-before-today', title: '오늘 이전을 막는 경우', note: '고를 수 없는 날에 이유를 함께 달아요' },
      { id: 'range-over-a-month', title: '범위가 한 달을 넘는 경우', note: '트리거는 달을 넘어도 시작, 끝을 그대로 보여요' },
      { id: 'no-value', title: '값이 없는 경우', note: "자리표시자로 형식('YYYY-MM-DD')을 미리 보여요" },
      { id: 'narrow-screen', title: '좁은 화면', note: '트리거 폭이 줄어도 값이 잘리지 않고 줄임표로 대신해요' },
    ],
    verified: false,
  },
  {
    id: 'field',
    name: 'Field',
    aliases: ['필드', '폼 필드', '입력 항목', 'form field', 'label'],
    category: 'inputs',
    status: 'stable',
    addedIn: 'v0.10.0',
    changedIn: 'v0.32.0',
    purpose:
      '라벨, 도움말, 오류를 입력 하나에 묶어요. id를 잇는 일이 이 컴포넌트의 존재 이유예요. Field가 useId로 만든 id를 컨텍스트에 담아 FieldLabel의 htmlFor와 FieldControl의 aria-describedby, aria-invalid로 손 대지 않고 이어 줘요.',
    whenToUse: [
      '라벨, 도움말, 오류를 입력 하나에 묶을 때 써요. 폼 한 줄, 설정 항목, 표 위 필터에 써요.',
    ],
    whenNotToUse: [
      'Select처럼 자기 노드를 그리지 않는 컴포넌트를 통째로 FieldControl로 감싸지 않아요. 실제로 그려지는 트리거를 감싸요.',
    ],
    accessibility: [
      'FieldLabel의 htmlFor, FieldControl의 aria-describedby와 aria-invalid를 Field가 같은 id로 이어 줘요.',
      '오류가 나와도 도움말을 지우지 않아요.',
    ],
    related: [
      { id: 'input', why: '한 줄 입력' },
      { id: 'select', why: '값 고르기' },
      { id: 'checkbox', why: '켜고 끄기' },
    ],
    anatomy: [
      {
        part: 'container',
        label: 'Container',
        note: 'layout이 stacked면 세로로 쌓고, horizontal이면 grid-cols-[auto_1fr]로 라벨과 값 칸을 나눠요',
      },
      { part: 'label', label: 'Label', note: 'FieldLabel. htmlFor로 Control과 이어져요. text-label-1-medium' },
      {
        part: 'requirement-mark',
        label: 'Requirement Mark',
        note: "필수는 '*', 선택은 '(선택)'. 라벨 문구 뒤에 붙어요",
        optional: true,
      },
      {
        part: 'control',
        label: 'Control',
        note: 'FieldControl. Slot으로 자식 하나에 id, aria-describedby, aria-invalid를 내려 줘요',
      },
      {
        part: 'help',
        label: 'Help',
        note: 'FieldHelp. text-muted-foreground, text-caption-1-regular',
        optional: true,
      },
      {
        part: 'error',
        label: 'Error',
        note: 'FieldError. text-destructive / text-caption-1-regular. 도움말이 있어도 지우지 않고 함께 등록돼요',
        optional: true,
      },
    ],
    properties: [
      {
        name: 'layout',
        title: 'Layout',
        description: '라벨을 입력 위에 둘지, 왼쪽 고정 폭에 둘지 정해요.',
        display: 'row',
        options: [
          { value: 'stacked', note: '기본. 라벨이 입력 위에 와요' },
          { value: 'horizontal', note: '라벨이 왼쪽 고정 폭. 설정 화면처럼 라벨이 짧고 항목이 많을 때' },
        ],
      },
      {
        name: 'state',
        title: 'State',
        description: '입력의 상호작용과 값의 상태를 나타내요.',
        display: 'grid',
        options: [
          { value: 'default' },
          { value: 'error', note: 'aria-invalid가 켜지고 FieldError가 함께 와요' },
          { value: 'disabled', note: '라벨도 함께 흐려져요' },
        ],
      },
      {
        name: 'label',
        title: 'Label',
        description: '필수, 선택 표시 여부를 정해요. 한 폼에서는 하나만 골라요.',
        display: 'row',
        options: [
          { value: 'plain', note: '표시 없음' },
          { value: 'required', note: "필수가 드문 폼에서 '*'로 표시" },
          { value: 'optional', note: "선택이 드문 폼에서 '(선택)'으로 표시" },
        ],
      },
    ],
    guidelines: [
      {
        id: 'label-above-input',
        title: 'Label above input',
        body: '라벨을 입력 위에 둬요. 시선이 아래로 내려가는 흐름과 맞고, 번역으로 라벨이 길어져도 자리가 흔들리지 않아요.',
        do: ['라벨을 입력 칸 바로 위에 놓아요'],
        dont: ['입력 옆이나 아래에 라벨을 두어 시선의 흐름을 거스르지 않아요'],
      },
      {
        id: 'help-before-error-after',
        title: 'Help before, error after',
        body: '도움말은 입력 앞에, 오류는 입력 뒤에 둬요. 도움말은 적기 전에 읽어야 하고 오류는 적은 뒤에 나와요.',
        do: ['도움말을 입력 위에, 오류를 입력 아래에 놓아요'],
        dont: ['오류 문구를 입력 위에 두어 도움말과 자리를 다투게 하지 않아요'],
      },
      {
        id: 'single-requirement-mark',
        title: 'One requirement mark per form',
        body: '필수 표시와 선택 표시 중 하나만 써요. 한 폼에서 둘을 섞으면 표시가 없는 항목이 무엇인지 알 수 없어요.',
        do: ['필수가 드문 폼에서는 필수만, 선택이 드문 폼에서는 선택만 표시해요'],
        dont: ['같은 폼 안에서 필수 표시와 선택 표시를 함께 쓰지 않아요'],
      },
      {
        id: 'keep-help-with-error',
        title: "Don't clear help on error",
        body: '오류가 나와도 도움말을 지우지 않아요. 무엇이 틀렸는지와 무엇을 넣어야 하는지는 둘 다 필요해요.',
        do: ['오류가 나타난 뒤에도 도움말을 그대로 둬요'],
        dont: ['오류 문구가 나타나면 도움말을 없애지 않아요'],
      },
      {
        id: 'wrap-the-rendered-element',
        title: 'Wrap the element that renders',
        body:
          'FieldControl은 Slot으로 자식에게 id를 내려줘요. 그 자식이 실제로 DOM 노드를 그려야 id가 어딘가에 붙어요. Select처럼 context만 제공하고 자기 노드를 그리지 않는 컴포넌트를 통째로 감싸면 id가 갈 곳이 없어 사라져요. Select 안에서 실제로 렌더링되는 SelectTrigger처럼, 그 컴포넌트가 실제로 그리는 요소를 감싸야 해요.',
        do: ['Select 안에서 실제로 렌더링되는 SelectTrigger를 FieldControl로 감싸요'],
        dont: ['Select처럼 context만 제공하는 컴포넌트를 통째로 FieldControl로 감싸지 않아요'],
      },
      {
        id: 'behavior',
        title: 'Behavior',
        body: 'FieldHelp는 자기 id를 Field에 등록해 입력의 aria-describedby에 실려요.',
      },
    ],
    usage: [
      { id: 'form-row', title: '폼 한 줄', note: '라벨과 입력 하나를 세로로 묶은 가장 흔한 자리' },
      { id: 'setting-item', title: '설정 항목', note: '라벨이 왼쪽 고정 폭인 가로 배치' },
      { id: 'table-filter', title: '표 위의 필터', note: '라벨 없이 입력만 두고 aria-label로 이름을 붙여요' },
      {
        id: 'grouped-inputs',
        title: '여러 입력을 한 라벨로 묶는 경우',
        note: 'htmlFor가 하나를 가리킬 수 없으므로 FieldControl 대신 fieldset, legend로 묶어요',
      },
    ],
    cases: [
      {
        id: 'error-with-help',
        title: '오류와 도움말이 함께 있는 경우',
        note: 'aria-describedby가 두 id를 공백으로 이어 붙여 함께 가리켜요',
      },
      { id: 'long-label', title: '라벨이 긴 경우', note: 'horizontal에서도 라벨은 줄바꿈되고 값 칸의 폭은 그대로예요' },
      { id: 'no-label', title: '라벨이 필요 없는 입력', note: 'FieldLabel 없이 FieldControl만 두고 aria-label로 이름을 대신해요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '폭이 좁아지면 값 칸이 함께 줄어들어요' },
    ],
    verified: false,
  },
  {
    id: 'file-upload',
    name: 'File Upload',
    aliases: ['파일 업로드', '파일 첨부', '드롭존', '업로드', 'upload', 'dropzone'],
    category: 'inputs',
    status: 'stable',
    addedIn: 'v0.10.0',
    changedIn: 'v0.32.0',
    purpose:
      '파일을 고르거나 끌어다 놓아 올릴 준비를 하게 해요. 네이티브 input을 감추고 그 위에 dropzone이나 버튼을 그려요. 이 컴포넌트는 파일을 실제로 올리지 않아요. 올리는 일은 이 화면을 쓰는 서비스의 몫이고, 여기서는 그 화면만 정해요.',
    whenToUse: [
      '프로필 이미지, 대량 등록 파일, 첨부 파일처럼 파일을 고르거나 끌어다 놓아 올릴 준비를 할 때 써요.',
    ],
    whenNotToUse: [
      '끌어다 놓기만 되는 영역으로 두지 않아요. 누를 수 있는 버튼을 함께 둬요.',
    ],
    accessibility: [
      '끌어다 놓기는 키보드로 할 수 없어서, 누를 수 있는 버튼(role="button")을 함께 둬요.',
      '허용 형식과 크기는 aria-describedby로 이어 미리 알려요.',
    ],
    related: [
      { id: 'progress', why: '큰 파일의 진행률' },
      { id: 'field', why: '라벨과 오류를 이을 때' },
    ],
    anatomy: [
      {
        part: 'dropzone',
        label: 'Dropzone',
        note: '점선 테두리의 영역이거나(dropzone) 버튼 하나(button). 눌러도 끌어다 놓아도 파일 창이 열려요',
      },
      { part: 'icon', label: 'Icon', note: 'size-6, dropzone 위쪽', optional: true },
      { part: 'instruction', label: 'Instruction', note: "'끌어다 놓거나 눌러서 올리세요' 같은 안내 문구" },
      { part: 'constraint', label: 'Constraint', note: '허용 형식과 최대 크기. 올리기 전에 미리 알려요', optional: true },
      { part: 'file-list', label: 'File List', note: '고른 파일들을 세로로 쌓아요', optional: true },
      { part: 'file-item', label: 'File Item', note: '이름, 크기, 진행률, 오류를 한 줄에 담아요' },
      { part: 'remove', label: 'Remove', note: '이 파일을 목록에서 지워요' },
    ],
    properties: [
      {
        name: 'variant',
        title: 'Variant',
        description: '고르는 영역의 모양을 정해요.',
        display: 'row',
        options: [
          { value: 'dropzone', note: '끌어다 놓기와 클릭을 함께 받는 넓은 영역' },
          { value: 'button', note: '자리가 좁을 때. 클릭만 받아요' },
        ],
      },
      {
        name: 'state',
        title: 'State',
        description: '상호작용 상태를 나타내요.',
        display: 'grid',
        options: [
          { value: 'default' },
          { value: 'hover', note: '포인터가 올라간 동안' },
          { value: 'dragging', note: '파일을 끌고 영역 위에 온 동안' },
          { value: 'disabled', note: '지금은 파일을 고를 수 없음' },
          { value: 'invalid', note: 'aria-invalid로 나타내요. 테두리 색과 문구를 함께 써요' },
        ],
      },
      {
        name: 'layout',
        title: 'Layout',
        description:
          '파일을 하나만 받는지 여러 개 받는지 정해요. layout이라는 이름의 prop은 없어요. multiple prop이 이 축을 갈라요.',
        display: 'row',
        options: [
          { value: 'single', note: '기본. 새로 고르면 이전 파일을 대신해요' },
          { value: 'multiple', note: '고를 때마다 목록에 더해요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'clickable-button',
        title: 'Clickable button, not drag alone',
        body: '끌어다 놓기만으로는 부족해요. 누를 수 있는 버튼을 함께 둬요. 끌어다 놓기는 키보드로 할 수 없어요.',
        do: ['dropzone 안에도 눌러서 파일 창을 여는 동작을 함께 둬요'],
        dont: ['끌어다 놓기만 되고 클릭으로는 열리지 않는 영역을 두지 않아요'],
      },
      {
        id: 'announce-format-and-size',
        title: 'Announce format and size upfront',
        body: '허용 형식과 최대 크기를 미리 적어요. 올린 뒤에 알리면 그 시간이 버려져요.',
        do: ['Constraint 문구에 허용 확장자와 최대 크기를 미리 적어요'],
        dont: ['파일을 고른 뒤에야 형식이나 크기 제한을 알리지 않아요'],
      },
      {
        id: 'show-progress',
        title: 'Show progress',
        body: '진행률을 보여요. 큰 파일은 Progress를 함께 써요.',
        do: ['큰 파일을 올리는 동안 FileUploadItem에 Progress를 함께 그려요'],
        dont: ['큰 파일이 끝날 때까지 진행 표시 없이 그대로 두지 않아요'],
      },
      {
        id: 'keep-failed-files',
        title: "Don't remove failed files",
        body: '실패한 파일을 목록에서 지우지 않아요. 왜 실패했는지와 함께 남겨 다시 시도할 수 있게 해요.',
        do: ['실패한 파일에 이유를 문구로 남기고 목록에 그대로 둬요'],
        dont: ['실패했다고 목록에서 조용히 지우지 않아요'],
      },
    ],
    usage: [
      { id: 'profile-image', title: '프로필 이미지', note: 'button 변형으로 이미지 하나만 빠르게 바꿔요' },
      { id: 'bulk-import', title: '대량 등록 파일', note: '형식이 정해진 파일 하나를 끌어다 놓거나 골라 올려요' },
      { id: 'attachment', title: '첨부 파일', note: '문서나 이미지 여러 개를 목록에 쌓아요' },
      { id: 'logo-replace', title: '로고 교체', note: '기존 로고를 새 파일로 바꿔요' },
    ],
    cases: [
      { id: 'wrong-format', title: '형식이 맞지 않는 경우', note: '지우지 않고 이유를 문구로 남겨요' },
      { id: 'over-size-limit', title: '크기를 넘는 경우', note: '최대 크기를 넘겼다는 이유를 함께 남겨요' },
      { id: 'uploading', title: '올리는 중', note: 'Progress로 진행률을 보여요' },
      { id: 'multiple-files', title: '여러 파일', note: '고른 파일마다 이름, 크기, 지우기가 한 줄씩 쌓여요' },
      {
        id: 'field-error',
        title: 'Field 안에서 오류인 경우',
        note: 'Field state="error"가 dropzone에 aria-invalid를 내려주고, 이유는 FieldError가 이어요',
      },
    ],
    verified: false,
  },
  {
    id: 'input',
    name: 'Input',
    aliases: ['텍스트 필드', '입력', '인풋', 'text field', 'textfield'],
    category: 'inputs',
    status: 'stable',
    addedIn: 'v0.7.0',
    changedIn: 'v0.32.0',
    purpose: '사용자가 한 줄짜리 값을 직접 입력하도록 해요. 여러 값 중 고르게 할 때는 Select를, 여러 줄이 필요하면 Textarea를 써요.',
    whenToUse: [
      '검색 상자, 폼 한 줄, 금액처럼 한 줄짜리 값을 직접 입력할 때 써요.',
    ],
    whenNotToUse: [
      '여러 값 중 고르면 Select를, 여러 줄이면 Textarea를 써요.',
    ],
    accessibility: [
      '자리표시자를 라벨 대신 쓰지 않아요.',
      '오류는 aria-invalid와 문구로 함께 알려요.',
    ],
    related: [
      { id: 'field', why: '라벨과 오류를 이을 때' },
      { id: 'textarea', why: '여러 줄일 때' },
      { id: 'input-group', why: '아이콘이나 단위를 붙일 때' },
      { id: 'password-input', why: '비밀번호일 때' },
    ],
    anatomy: [
      { part: 'container', label: 'Container', note: '테두리는 border-input, 높이는 size 토큰, 모서리는 radius-md' },
      {
        part: 'value',
        label: 'Value',
        note: '사용자가 입력한 값. text-body-2-regular, sm은 text-body-3-regular. 비어 있으면 이 자리에 자리표시자가 대신 보여요',
      },
      {
        part: 'prefix-icon',
        label: 'Prefix Icon',
        note: 'size-4, 입력 칸 왼쪽 left-3. 값과의 간격은 입력 칸의 pl-9가 만들어요',
        optional: true,
      },
      {
        part: 'suffix',
        label: 'Suffix',
        note: '지우기 버튼이나 단위 표시. 입력 칸 오른쪽 right-3, 값과의 간격은 pr-9가 만들어요',
        optional: true,
      },
    ],
    properties: [
      {
        name: 'size',
        title: 'Size',
        description: '입력 칸의 높이를 정해요. sm은 글자도 14px로 작아져요. 같은 줄에 놓이는 컨트롤끼리는 크기를 맞춰요.',
        display: 'row',
        options: [
          { value: 'sm', note: '글자 14px' },
          { value: 'default', note: '글자 16px' },
          { value: 'lg', note: '글자 16px' },
        ],
      },
      {
        name: 'state',
        title: 'State',
        description: '상호작용과 값의 상태를 나타내요.',
        display: 'grid',
        options: [
          { value: 'default' },
          { value: 'hover', note: '포인터가 올라간 동안' },
          { value: 'focus', note: '키보드 포커스. 항상 보여야 해요' },
          { value: 'disabled', note: '지금 값을 바꿀 수 없음' },
          { value: 'invalid', note: 'aria-invalid로 나타내요. 테두리 색과 문구를 함께 써요' },
          {
            value: 'readonly',
            note: '값을 읽고 복사할 수 있으나 고칠 수 없어요. disabled와 달라요',
          },
        ],
      },
      {
        name: 'width',
        title: 'Width',
        description: '입력 칸이 차지하는 가로 폭을 정해요. 기대하는 값의 길이에 맞춰요.',
        display: 'row',
        options: [
          { value: 'hug', note: '기대하는 값 길이에 맞춘 폭. 기본' },
          { value: 'fill', note: '부모 요소의 폭을 채워요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'placeholder-as-label',
        title: 'Placeholder as label',
        body: '자리표시자를 라벨 대신 쓰면 안 돼요. 입력을 시작하는 순간 사라지므로 무엇을 넣는 칸인지 알 수 없게 돼요.',
        do: ['입력 칸마다 라벨을 둬요', '자리표시자는 형식이나 예시를 보여줄 때만 써요'],
        dont: ['라벨 없이 자리표시자만으로 입력 칸의 용도를 설명하지 않아요'],
      },
      {
        id: 'error-indication',
        title: 'Error indication',
        body: '오류는 색만으로 알리지 않아요. 테두리 색과 함께 문구를 달아야 하며, 문구는 Writing의 오류 메시지 규칙을 따라요.',
        do: ['aria-invalid와 함께 오류 문구를 보여줘요', '문구는 Writing의 오류 메시지 규칙을 따라요'],
        dont: ['테두리 색만 바꾸고 문구를 생략하지 않아요'],
      },
      {
        id: 'width',
        title: 'Width',
        body: '폭은 기대하는 값의 길이에 맞춰요. 우편번호 칸이 이름 칸과 같은 폭이면 무엇을 넣는 칸인지 흐려져요.',
        do: ['짧은 값에는 좁은 폭을 써요', '기대하는 값의 길이에 폭을 맞춰요'],
        dont: ['모든 입력 칸을 같은 폭으로 맞추지 않아요'],
      },
      {
        id: 'shared-rules',
        title: 'Shared rules',
        body: "Input, Select, Checkbox 셋이 함께 지키는 규칙이에요. 높이는 같은 size에서 서로 같아요. sm은 표와 필터 줄, default는 폼, lg는 단독 입력이에요. 포커스 링은 셋이 같은 모양이에요. 오류는 aria-invalid로 나타내고 색과 문구를 함께 써요. 비활성과 읽기 전용은 달라요. 상태 표현의 자세한 규칙은 Foundations의 State 문서를 따라요.",
      },
    ],
    usage: [
      { id: 'search-box', title: '검색 상자', note: '앞에 검색 아이콘을 두고 자리표시자로 예시를 보여줘요' },
      { id: 'form-row', title: '폼 한 줄', note: '라벨 + 입력 + 도움말' },
      { id: 'table-filter', title: '표 안 필터', note: 'sm 크기로 주변 컨트롤과 높이를 맞춰요' },
      { id: 'amount-input', title: '금액 입력', note: '뒤에 단위를 붙여요' },
    ],
    cases: [
      { id: 'overflow-value', title: '값이 칸보다 긴 경우', note: '줄바꿈하지 않고 칸 안에서 스크롤돼요' },
      { id: 'readonly', title: '읽기 전용', note: '읽고 복사할 수 있으나 고칠 수 없어요. disabled와 달라요' },
      { id: 'error-with-help', title: '오류와 도움말이 함께 있는 경우', note: '오류 문구가 도움말 자리를 대신해요' },
      { id: 'password', title: '비밀번호', note: 'type만 다르고 시각적으로는 달라지지 않아요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '기본 폭이 부모를 채우므로 별도 처리가 필요 없어요' },
    ],
    verified: true,
  },
  {
    id: 'input-group',
    name: 'Input Group',
    aliases: ['인풋 그룹', '입력 묶음', '검색창', 'search input'],
    category: 'inputs',
    status: 'stable',
    addedIn: 'v0.25.0',
    changedIn: 'v0.32.0',
    purpose:
      'Input에 아이콘, 버튼, 짧은 텍스트를 붙여 하나의 입력처럼 보이게 묶어요. 검색 아이콘, 단위, 지우기 버튼처럼 입력과 한 몸으로 움직여야 하는 것에 써요.',
    whenToUse: [
      '검색 아이콘, 단위, 지우기 버튼처럼 입력과 한 몸으로 움직여야 하는 것을 Input에 붙일 때 써요.',
    ],
    whenNotToUse: [
      'addon 하나에 동작 여럿을 넣지 않아요.',
    ],
    accessibility: [
      '묶음에는 role="group"이 붙어요. InputGroupAddon은 Input 뒤에 적어 Tab 순서를 지켜요.',
      '아이콘만 있는 InputGroupButton에는 aria-label을 줘요.',
    ],
    related: [
      { id: 'input', why: '붙는 입력 칸' },
      { id: 'button-group', why: '버튼끼리 묶을 때' },
    ],
    anatomy: [
      {
        part: 'container',
        label: 'Container',
        note: 'Input과 같은 테두리, 배경, radius. 포커스 고리는 focus-within으로 컨테이너에 떠요',
      },
      { part: 'input', label: 'Input', note: '테두리 없이 배경이 투명해요. 남는 폭을 모두 차지해요. 글자는 text-body-2-regular, sm 묶음에서는 text-body-3-regular' },
      {
        part: 'addon',
        label: 'Addon',
        note: '아이콘, InputGroupText, InputGroupButton 중 하나. align으로 inline-start나 inline-end에 놓여요',
        optional: true,
      },
    ],
    properties: [
      {
        name: 'size',
        title: 'Size',
        description: '같은 줄에 놓이는 컨트롤과 높이를 맞춰요. Input과 같은 control 토큰을 써요. 안쪽 입력 값도 Input처럼 sm에서는 14px로 작아져요.',
        display: 'row',
        options: [
          { value: 'sm', note: '표 위 필터 줄. 글자 14px' },
          { value: 'default', note: '기본' },
          { value: 'lg', note: '화면 위쪽 넓은 검색창' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'addon-after-input-in-dom',
        title: 'Addon order',
        body: 'InputGroupAddon은 항상 Input 뒤에 둬요. align은 보이는 자리만 정할 뿐 DOM 순서와 달라요. 뒤에 두어야 Tab 이동이 입력 칸 다음 addon 순서로 자연스러워요.',
        do: ['InputGroupAddon을 InputGroupInput 다음에 적고, 보이는 위치는 align으로 정해요'],
        dont: ['보이는 자리를 맞추겠다고 InputGroupAddon을 Input보다 앞서 적지 않아요'],
      },
      {
        id: 'one-action-per-addon',
        title: 'One action per addon',
        body: 'addon 하나에는 핵심 동작 하나만 둬요. 아이콘이 여러 개면 무엇을 눌러야 하는지 헷갈려요.',
        do: ['검색, 지우기, 복사처럼 뜻이 분명한 동작 하나만 InputGroupButton으로 둬요'],
        dont: ['한 addon 안에 관련 없는 동작을 여러 개 욱여넣지 않아요'],
      },
      {
        id: 'icon-only-addon-needs-label',
        title: 'Icon-only addon buttons',
        body: '아이콘만 있는 InputGroupButton에 이름을 줘요. 아이콘만 두면 스크린 리더가 아무것도 읽지 못해요.',
        do: ['아이콘만 있는 InputGroupButton에 aria-label을 붙여요'],
        dont: ['이름 없이 아이콘만 남기지 않아요'],
      },
      {
        id: 'behavior',
        title: 'Behavior',
        body: '포커스 고리는 안의 InputGroupInput이 포커스를 받을 때 컨테이너 전체에 떠요.',
      },
    ],
    usage: [
      { id: 'search-input', title: '검색창', note: '앞에 검색 아이콘 addon을 둬요' },
      { id: 'amount-input', title: '금액 입력', note: '앞에 통화 기호, 뒤에 단위 텍스트를 붙여요' },
      { id: 'copyable-value', title: '복사할 수 있는 값', note: '읽기 전용 입력 뒤에 복사 버튼을 붙여요' },
      { id: 'domain-input', title: '도메인 입력', note: '앞뒤에 고정 텍스트(https://, .com)를 붙여 나머지만 입력받아요' },
    ],
    cases: [
      { id: 'both-ends', title: '앞뒤 모두에 addon이 있는 경우', note: 'inline-start, inline-end를 함께 써요' },
      { id: 'disabled', title: '비활성인 경우', note: '컨테이너 전체가 흐려지고 addon도 함께 비활성으로 보여요' },
      { id: 'invalid', title: '오류인 경우', note: '테두리와 고리가 destructive 색으로 바뀌어요' },
      { id: 'narrow-screen', title: '좁은 화면', note: 'Input이 줄어들고 addon은 줄어들지 않아요' },
    ],
    verified: false,
  },
  {
    id: 'password-input',
    name: 'Password Input',
    aliases: ['비밀번호 입력', '비밀번호', '패스워드', 'password', 'password field'],
    category: 'inputs',
    status: 'stable',
    addedIn: 'v0.29.0',
    changedIn: 'v0.32.0',
    purpose:
      '비밀번호를 가린 채 입력받고, 오른쪽 눈 아이콘으로 입력한 값을 잠깐 펼쳐 확인하게 해요. 로그인, 비밀번호 재설정, 비밀번호 변경에 써요. 가리기만 하면 될 때는 Input에 type="password"를 줘요.',
    whenToUse: [
      '로그인, 비밀번호 재설정, 비밀번호 변경에서 가린 값을 잠깐 펼쳐 확인하게 할 때 써요.',
    ],
    whenNotToUse: [
      '가리기만 하면 될 때는 Input에 type="password"를 줘요.',
    ],
    accessibility: [
      '눈 아이콘 버튼은 aria-label, aria-controls, aria-pressed로 무엇을 펼치는지와 지금 상태를 알려요.',
      'autocomplete 값으로 현재 비밀번호와 새 비밀번호를 구별해요.',
    ],
    related: [
      { id: 'input', why: '가리기만 할 때' },
      { id: 'field', why: '조건 도움말과 오류를 이을 때' },
    ],
    anatomy: [
      { part: 'container', label: 'Container', note: 'Input과 같은 테두리, 배경, 높이, radius를 져요. 오른쪽에 토글 자리(pr-9)를 비워 둬요' },
      { part: 'value', label: 'Value', note: '기본은 가린 점으로 보이고, 토글을 누르면 입력한 글자 그대로 보여요. 글자는 Input과 같이 text-body-2-regular, sm은 text-body-3-regular예요' },
      {
        part: 'toggle',
        label: 'Toggle',
        note: 'w-9 버튼 안의 size-4 눈 아이콘. 누를 때마다 표시, 숨기기가 바뀌고, aria-label과 aria-pressed가 함께 바뀌어요',
      },
    ],
    /*
     * state에 focus를 두지 않는다. 강제 포커스(.state-focus)는 그 안의
     * 자손 전부에 focus-visible을 걸어 입력 칸과 토글에 고리가 두 개
     * 겹쳐 보인다 — 실제로는 둘 중 하나만 포커스를 받는다. 입력 칸의
     * 포커스 고리는 Input과 같다. 보이기 상태(가림·펼침)도 축으로 두지
     * 않는다 — 컴포넌트 안에서만 관리하는 값이라 밖에서 정할 수 없고,
     * 토글을 직접 눌러 확인한다.
     */
    properties: [
      {
        name: 'size',
        title: 'Size',
        description: '입력 칸의 높이를 정해요. Input과 같은 control 토큰을 써요. sm은 글자도 14px로 작아져요.',
        display: 'row',
        options: [
          { value: 'sm', note: '글자 14px' },
          { value: 'default', note: '글자 16px' },
          { value: 'lg', note: '글자 16px' },
        ],
      },
      {
        name: 'state',
        title: 'State',
        description: '상호작용과 값의 상태를 나타내요. 포커스 고리는 Input과 같아요.',
        display: 'grid',
        options: [
          { value: 'default' },
          { value: 'hover', note: '포인터가 올라간 동안' },
          { value: 'disabled', note: '입력 칸과 토글이 함께 막혀요' },
          { value: 'invalid', note: 'aria-invalid로 나타내요. 테두리 색과 문구를 함께 써요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'autocomplete',
        title: 'Autocomplete',
        body: "autocomplete 값으로 현재 비밀번호와 새 비밀번호를 구별해요. 로그인 칸은 'current-password', 새로 정하는 칸은 'new-password'이에요. 값이 없으면 비밀번호 관리자가 엉뚱한 칸을 채워요.",
        do: ["로그인 칸에 autocomplete='current-password'를 줘요", "새 비밀번호 칸에 autocomplete='new-password'를 줘요"],
        dont: ['autocomplete 없이 비밀번호 칸을 두지 않아요'],
      },
      {
        id: 'rule-before-error',
        title: 'Rule before error',
        body: '새 비밀번호의 조건은 입력하기 전에 도움말로 보여줘요. 제출한 뒤에야 조건을 알리면 같은 칸을 여러 번 다시 채우게 돼요.',
        do: ['조건을 입력 칸 아래 도움말로 미리 적어요'],
        dont: ['조건을 숨겨 두었다가 오류 문구로 처음 알리지 않아요'],
      },
    ],
    usage: [
      { id: 'login-form', title: '로그인', note: '이메일 다음 칸. current-password로 비밀번호 관리자가 채워요' },
      { id: 'change-password', title: '비밀번호 변경', note: '현재 비밀번호와 새 비밀번호를 나눠 받아요' },
    ],
    cases: [
      { id: 'invalid', title: '오류인 경우', note: '테두리가 destructive 색으로 바뀌고 오류 문구가 도움말 자리를 대신해요' },
      { id: 'disabled', title: '비활성인 경우', note: '토글도 함께 막혀 값을 펼칠 수 없어요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '부모를 채우고 토글은 오른쪽 끝에 붙어 있어요' },
    ],
    verified: false,
  },
  {
    id: 'radio',
    name: 'Radio',
    aliases: ['라디오', '단일 선택', 'radio group'],
    category: 'inputs',
    status: 'stable',
    addedIn: 'v0.8.0',
    changedIn: 'v0.32.0',
    purpose: '여럿 중 하나만 고르도록 해요. 여럿을 고를 수 있으면 Checkbox를 써요.',
    whenToUse: [
      '선택지 다섯 개 이하에서 하나만 고를 때 써요.',
    ],
    whenNotToUse: [
      '여럿을 고를 수 있으면 Checkbox를, 선택지가 다섯을 넘으면 Select를 써요.',
    ],
    accessibility: [
      '묶음 안 화살표 이동은 Radix RadioGroup이 맡아요.',
      '오류는 aria-invalid로 알려요.',
    ],
    related: [
      { id: 'checkbox', why: '여럿을 고를 때' },
      { id: 'select', why: '선택지가 다섯을 넘을 때' },
    ],
    anatomy: [
      {
        part: 'group',
        label: 'Group',
        note: "항목을 감싸고 role='radiogroup'을 부여해요. layout에 따라 세로나 가로로 늘어놓아요",
      },
      {
        part: 'item',
        label: 'Item',
        note: 'size-4 원, 꺼짐은 border-input, 켜지면 border-primary. 켜지면 안쪽에 size-2 점이 채워져요',
      },
      { part: 'label', label: 'Label', note: 'text-body-2-regular. 항목과 함께 눌리는 자리' },
      {
        part: 'description',
        label: 'Description',
        note: '라벨 아래의 보조 설명. text-muted-foreground / text-caption-1-regular',
        optional: true,
      },
    ],
    properties: [
      {
        name: 'state',
        title: 'State',
        description: '선택 여부와 상호작용을 나타내요.',
        display: 'grid',
        options: [
          { value: 'unselected' },
          { value: 'selected' },
          { value: 'hover', note: '포인터가 올라간 동안. 선택된 항목에서는 보이지 않아요' },
          { value: 'focus', note: '키보드 포커스. 항상 보여야 해요' },
          { value: 'disabled', note: '지금 상태를 바꿀 수 없음' },
        ],
      },
      {
        name: 'layout',
        title: 'Layout',
        description: '항목을 늘어놓는 방향과 설명 유무를 정해요.',
        display: 'row',
        options: [
          { value: 'vertical', note: '기본. 항목이 여럿이거나 설명이 붙을 때' },
          { value: 'horizontal', note: '항목이 짧고 적을 때' },
          { value: 'with-description', note: '항목마다 보조 설명이 필요할 때' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'option-count',
        title: 'Option count',
        body: '선택지가 다섯을 넘으면 Radio 대신 Select를 써요. 항목이 많아지면 화면을 많이 차지하고 한눈에 훑기 어려워요.',
        do: ['선택지가 다섯 이하일 때 Radio를 써요'],
        dont: ['선택지가 다섯을 넘는데 Radio로 늘어놓지 않아요'],
      },
      {
        id: 'default-selection',
        title: 'Default selection',
        body: '기본값을 반드시 하나 골라요. 아무것도 선택되지 않은 채로 두면 사용자가 무엇을 골라야 하는지 짐작해야 해요.',
        do: ['처음부터 항목 하나가 선택된 상태로 둬요'],
        dont: ['아무 항목도 선택되지 않은 채로 폼을 시작하지 않아요'],
      },
      {
        id: 'no-deselect',
        title: 'No deselect',
        body: "Radio는 한 번 선택하면 스스로 선택을 취소할 수 없어요. '선택 안 함'이 필요하면 그것도 하나의 항목으로 둬요.",
        do: ["'선택 안 함'이 뜻 있는 값이면 항목으로 만들어요"],
        dont: ["선택을 취소하는 항목 없이 '선택 안 함'을 기대하지 않아요"],
      },
      {
        id: 'no-size-axis',
        title: 'No size axis',
        body: 'Radio는 size 축을 두지 않아요. Radio는 한 크기로 충분하고, 크기를 늘리면 옆 글자와의 정렬이 깨져요.',
        do: ['Radio를 옆 라벨의 줄 높이에 맞춘 한 크기로 써요'],
        dont: ['Radio만 키워 옆 글자와의 정렬을 어긋나게 하지 않아요'],
      },
      {
        id: 'shared-rules',
        title: 'Shared rules',
        body: 'Checkbox와 짝을 이루는 컴포넌트예요. size 축을 두지 않는 이유는 Checkbox와 같은 문구로 적어요. 포커스 링은 Input, Select, Checkbox와 같은 모양이에요.',
      },
    ],
    usage: [
      { id: 'sort-order', title: '정렬 기준', note: '선택지가 몇 개 안 될 때는 Select 대신 Radio로 바로 보여요' },
      { id: 'deploy-scope', title: '배포 범위', note: '전체, 단계적처럼 서로 배타적인 범위 중 하나를 골라요' },
      { id: 'billing-cycle', title: '결제 주기', note: '월간, 연간처럼 값마다 설명이 필요할 때 with-description을 써요' },
      { id: 'permission-level', title: '권한 등급', note: '등급은 항상 하나이므로 Checkbox가 아니라 Radio를 써요' },
    ],
    cases: [
      { id: 'two-line-item', title: '항목이 두 줄 이상', note: '항목은 첫 줄에 맞춰 위쪽에 정렬해요' },
      { id: 'disabled-selected', title: '비활성인데 선택된 경우', note: '색은 흐려지지만 선택된 상태 자체는 그대로 보여요' },
      { id: 'two-options', title: '항목이 둘뿐', note: '둘뿐이어도 서로 배타적이면 Radio를 써요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '라벨이 줄바꿈되어도 항목과의 정렬은 유지돼요' },
    ],
    verified: true,
  },
  {
    id: 'select',
    name: 'Select',
    aliases: ['셀렉트', '드롭다운', '선택', 'dropdown', 'combobox'],
    category: 'inputs',
    status: 'stable',
    addedIn: 'v0.7.0',
    changedIn: 'v0.32.0',
    purpose: '여러 값 중 하나를 고르게 해요. 선택지가 둘셋뿐이면 Radio를, 동작을 실행하는 자리에는 Dropdown Menu를 써요.',
    whenToUse: [
      '선택지가 여럿인 값 하나를 고를 때 써요.',
    ],
    whenNotToUse: [
      '선택지가 둘셋뿐이면 Radio를, 동작을 실행하면 Dropdown Menu를, 열 개가 넘어 검색이 필요하면 Combobox를 써요.',
    ],
    accessibility: [
      '목록의 역할, 화살표 이동, 고른 항목 표시는 Radix Select가 맡아요.',
      'Field로 이을 때는 실제로 그려지는 SelectTrigger를 FieldControl로 감싸요.',
    ],
    related: [
      { id: 'radio', why: '선택지가 적을 때' },
      { id: 'dropdown-menu', why: '동작을 실행할 때' },
      { id: 'combobox', why: '검색이 필요할 때' },
    ],
    anatomy: [
      {
        part: 'trigger',
        label: 'Trigger',
        note: '테두리, 높이, 포커스 링은 Input과 같은 토큰. 오른쪽 끝에 size-4 ChevronDown. 목록은 bg-popover, radius-md, z-popover, 줄은 text-body-2-regular',
      },
      {
        part: 'value',
        label: 'Value',
        note: '선택된 항목의 문구. text-body-2-regular, sm은 text-body-3-regular. 아직 고르지 않았으면 이 자리에 자리표시자가 대신 보여요',
      },
    ],
    properties: [
      {
        name: 'size',
        title: 'Size',
        description: '트리거의 높이를 정해요. sm은 글자도 14px로 작아져요. 같은 줄에 놓이는 컨트롤끼리는 크기를 맞춰요.',
        display: 'row',
        options: [
          { value: 'sm', note: '글자 14px' },
          { value: 'default', note: '글자 16px' },
          { value: 'lg', note: '글자 16px' },
        ],
      },
      {
        name: 'state',
        title: 'State',
        description: '상호작용 상태를 나타내요.',
        display: 'grid',
        options: [
          { value: 'default' },
          { value: 'hover', note: '포인터가 올라간 동안' },
          { value: 'focus', note: '키보드 포커스. 항상 보여야 해요' },
          { value: 'disabled', note: '지금 선택을 바꿀 수 없음' },
          { value: 'invalid', note: 'aria-invalid로 나타내요. 테두리 색과 문구를 함께 써요' },
        ],
      },
      {
        name: 'width',
        title: 'Width',
        description: '트리거가 차지하는 가로 폭을 정해요. 기대하는 값의 길이에 맞춰요.',
        display: 'row',
        options: [
          { value: 'hug', note: '기대하는 값 길이에 맞춘 폭. 기본' },
          { value: 'fill', note: '부모 요소의 폭을 채워요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'radio-vs-select',
        title: 'Radio vs Select',
        body: '선택지가 적으면 Radio를, 많으면 Select를 써요. 둘셋뿐인데 접어 두면 누르는 수만 늘어나요.',
        do: ['선택지가 넷 이상이면 Select를 써요', '선택지를 한눈에 다 보여줄 필요가 없을 때 접어 둬요'],
        dont: ['선택지가 두셋뿐인데 Select로 접어 두지 않아요'],
      },
      {
        id: 'placeholder-vs-default',
        title: 'Placeholder vs default value',
        body: '자리표시자와 기본값을 구별해요. 고르지 않은 상태와 기본이 골라진 상태는 달라요.',
        do: ['기본으로 둘 값이 있으면 defaultValue로 미리 선택해요', '정말 고르지 않았으면 자리표시자를 써요'],
        dont: ['기본값을 자리표시자 문구로 흉내 내지 않아요'],
      },
      {
        id: 'item-order',
        title: 'Item order',
        body: '항목 순서에 뜻을 담아요. 빈도나 크기 순이 알파벳순보다 나은 자리가 많아요.',
        do: ['빈도나 단계가 있으면 그 순서를 따라요', '자주 쓰는 항목을 위로 올려요'],
        dont: ['뜻 없이 알파벳순으로만 늘어놓지 않아요'],
      },
      {
        id: 'select-vs-dropdown-menu',
        title: 'Select vs Dropdown Menu',
        body: 'Select와 Dropdown Menu를 바꿔 쓰지 않아요. Select는 값을 고르고 Dropdown Menu는 동작을 실행해요.',
        do: ['상태나 분류처럼 값을 고르는 자리에는 Select를 써요', '삭제, 수정처럼 동작을 실행하는 자리에는 Dropdown Menu를 써요'],
        dont: ['동작을 실행하는 자리에 Select를 쓰지 않아요'],
      },
      {
        id: 'shared-rules',
        title: 'Shared rules',
        body: "Input, Select, Checkbox 셋이 함께 지키는 규칙이에요. 높이는 같은 size에서 서로 같아요. sm은 표와 필터 줄, default는 폼, lg는 단독 입력이에요. 포커스 링은 셋이 같은 모양이에요. 오류는 aria-invalid로 나타내고 색과 문구를 함께 써요. 상태 표현의 자세한 규칙은 Foundations의 State 문서를 따라요.",
      },
      {
        id: 'behavior',
        title: 'Behavior',
        body: '열리면 트리거 아래에 목록이 떠요. 포커스된 줄은 bg-accent이고, 고른 항목에는 오른쪽에 Check 아이콘이 함께 보여요. Input과 같은 토큰이라 나란히 놓여도 어긋나지 않아요.',
      },
    ],
    usage: [
      { id: 'table-filter', title: '표 필터', note: 'sm 크기로 주변 컨트롤과 높이를 맞춰요' },
      { id: 'form-category', title: '폼의 분류 선택', note: '라벨과 함께 폼 한 줄에 놓아요' },
      { id: 'page-size', title: '페이지당 행 수', note: '숫자 몇 개 중 하나를 고르는 좁은 트리거' },
      { id: 'status-change', title: '상태 변경', note: '표의 행에서 상태를 바로 바꿀 때 써요' },
    ],
    cases: [
      { id: 'many-items', title: '항목이 아주 많은 경우', note: '목록이 뷰포트를 넘으면 목록 안에서 스크롤돼요' },
      { id: 'long-item-text', title: '항목 글이 트리거보다 긴 경우', note: '줄바꿈하지 않고 잘려요' },
      { id: 'single-option', title: '선택지가 하나뿐인 경우', note: 'Select로 접어 두는 대신 값을 그대로 보여주는 편이 나아요' },
      { id: 'empty-list', title: '비어 있는 목록', note: '항목이 없다는 안내를 목록 자리에 보여줘요' },
    ],
    verified: true,
  },
  {
    id: 'slider',
    name: 'Slider',
    aliases: ['슬라이더', '범위 선택', '값 조절', 'range slider'],
    category: 'inputs',
    status: 'stable',
    addedIn: 'v0.10.0',
    changedIn: 'v0.32.0',
    purpose: '드래그하거나 화살표 키로 움직여 값을 어림잡아 골라요. Radix의 Slider를 감싸요.',
    whenToUse: [
      '값을 어림잡아 고를 때 써요. 드래그나 화살표 키로 움직여요.',
    ],
    whenNotToUse: [
      '정확한 값이 필요하면 입력 칸을 곁에 둬요.',
      '선택지가 다섯 개 이하면 Radio를 써요.',
    ],
    accessibility: [
      '손잡이는 role="slider"이고, aria-label이나 aria-labelledby로 이름을 받아요.',
      '값은 숫자로도 함께 보여요.',
    ],
    related: [
      { id: 'input', why: '정확한 값을 적을 때' },
      { id: 'radio', why: '선택지가 적을 때' },
    ],
    anatomy: [
      { part: 'track', label: 'Track', note: '전체 범위를 나타내는 바탕. 늘 bg-muted예요' },
      {
        part: 'range',
        label: 'Range',
        note: '손잡이가 하나면 시작부터 손잡이까지, range처럼 둘이면 두 손잡이 사이를 bg-primary로 채워요',
      },
      {
        part: 'thumb',
        label: 'Thumb',
        note: '드래그하거나 화살표 키로 움직이는 손잡이. 테두리와 bg-background. layout이 range면 값의 개수만큼 둘이 돼요',
      },
      { part: 'value', label: 'Value', note: '지금 값을 숫자로 보여요', optional: true },
    ],
    properties: [
      {
        name: 'size',
        title: 'Size',
        description: 'Track의 두께와 Thumb의 크기를 함께 정해요.',
        display: 'row',
        options: [
          { value: 'sm', note: '표 행, 필터 줄처럼 조밀한 자리' },
          { value: 'default', note: '기본' },
        ],
      },
      {
        name: 'state',
        title: 'State',
        description: '상호작용 상태를 나타내요.',
        display: 'grid',
        options: [
          { value: 'default' },
          { value: 'focus', note: '키보드 포커스. 화살표 키로 값을 움직일 수 있어요' },
          { value: 'disabled', note: '지금 값을 바꿀 수 없음' },
        ],
      },
      {
        name: 'layout',
        title: 'Layout',
        description:
          '손잡이가 하나인지 둘인지를 정해요. layout이라는 이름의 prop은 없어요. value(비제어라면 defaultValue) 배열의 길이가 손잡이 수예요.',
        display: 'row',
        options: [
          { value: 'single', note: '값 하나를 골라요' },
          { value: 'range', note: '값이 둘이에요. 손잡이가 둘이고 그 사이가 채워져요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'show-value-as-number',
        title: 'Numeric value',
        body: '값을 숫자로 함께 보여요. 손잡이 위치만으로는 지금 값이 얼마인지 읽히지 않아요.',
        do: ['손잡이 곁에 지금 값을 숫자로 함께 보여요'],
        dont: ['손잡이 위치만 보이고 값을 숫자로 남기지 않아요'],
      },
      {
        id: 'exact-value-needs-input',
        title: 'Exact values',
        body: '정확한 값이 필요하면 입력 칸을 곁에 둬요. Slider는 어림잡는 도구예요. 37을 정확히 맞춰야 하는 자리에는 맞지 않아요.',
        do: ['정확한 값이 중요하면 Slider 곁에 숫자 입력 칸을 둬요'],
        dont: ['정확한 값이 필요한 자리에 Slider 하나만 두지 않아요'],
      },
      {
        id: 'step-matches-unit',
        title: 'Step and unit',
        body: '눈금 간격을 값의 단위에 맞춰요. 0.01씩 움직이는 Slider는 손으로 맞출 수 없어요.',
        do: ['값이 실제로 뜻을 갖는 단위로 step을 정해요'],
        dont: ['너무 잘게 나눈 step으로 손으로 맞추기 어렵게 두지 않아요'],
      },
      {
        id: 'five-or-fewer-use-radio',
        title: 'Few options',
        body: '선택지가 다섯 개 이하면 Slider를 쓰지 않아요. Radio가 더 빠르고 정확해요.',
        do: ['선택지가 다섯 개를 넘고 연속된 값일 때 Slider를 써요'],
        dont: ['다섯 개 이하의 정해진 선택지를 Slider로 고르게 하지 않아요'],
      },
    ],
    usage: [
      { id: 'price-range-filter', title: '가격 범위 필터', note: 'range로 최소, 최대 가격을 함께 골라요' },
      { id: 'threshold-setting', title: '임계값 설정', note: '알림을 보낼 기준값을 하나 골라요' },
      { id: 'image-quality', title: '이미지 품질', note: '저장할 때 압축 정도를 골라요' },
      { id: 'display-count', title: '표시 개수', note: '한 화면에 보일 항목 수를 골라요' },
    ],
    cases: [
      { id: 'wide-range', title: '범위가 아주 넓은 경우', note: '전체 범위가 넓을수록 손잡이 하나가 움직이는 값의 폭도 커져요' },
      { id: 'thumbs-at-same-value', title: '두 손잡이가 같은 값이 된 경우', note: '겹쳐도 각자 화살표 키로 다시 갈라 움직일 수 있어요' },
      { id: 'no-value', title: '값이 없는 경우', note: '아직 고르지 않았으면 범위의 시작값을 기본으로 둬요' },
      {
        id: 'error-with-help',
        title: '도움말, 오류와 함께 있는 경우',
        note: "Field가 감싸면 도움말, 오류의 id가 역할 없는 Root가 아니라 role='slider'를 단 손잡이의 aria-describedby로 이어져요. state가 error일 때의 aria-invalid도 같은 자리에 붙어요",
      },
      { id: 'narrow-screen', title: '좁은 화면', note: '폭이 좁아져도 Track이 부모 폭을 그대로 따라가요' },
    ],
    verified: false,
  },
  {
    id: 'switch',
    name: 'Switch',
    aliases: ['스위치', '토글', 'toggle', '온오프', 'on off'],
    category: 'inputs',
    status: 'stable',
    addedIn: 'v0.8.0',
    changedIn: 'v0.32.0',
    purpose:
      '즉시 반영되는 켜고 끄기를 나타내요. Checkbox와 달라요. Checkbox는 저장을 눌러야 반영되고 Switch는 누르는 즉시 반영돼요.',
    whenToUse: [
      '누르는 즉시 반영되는 켜고 끄기에 써요.',
    ],
    whenNotToUse: [
      '저장 버튼이 있는 폼에서는 Checkbox를 써요.',
      '되돌리기 어려운 동작에는 쓰지 않아요.',
    ],
    accessibility: [
      '반영을 기다리는 동안 aria-busy를 켜고 손잡이 자리에 Spinner를 보여요.',
      '라벨은 켜진 상태를 뜻하는 말로 적어요.',
    ],
    related: [
      { id: 'checkbox', why: '저장해야 반영될 때' },
      { id: 'toggle', why: '보고 있는 것에 서식을 켤 때' },
    ],
    anatomy: [
      {
        part: 'track',
        label: 'Track',
        note: 'w-11 h-6, 꺼짐은 bg-input, 켜짐은 bg-primary, 모서리는 radius-full',
      },
      {
        part: 'thumb',
        label: 'Thumb',
        note: 'size-5 원(bg-background). 상태에 따라 트랙의 왼쪽이나 오른쪽으로 옮겨가요. pending이면 이 자리에 Spinner가 대신 그려져요',
      },
      { part: 'label', label: 'Label', note: 'text-body-2-regular. 켜진 상태를 뜻하는 말로 적어요', optional: true },
      {
        part: 'description',
        label: 'Description',
        note: '라벨 아래의 보조 설명. text-muted-foreground / text-caption-1-regular',
        optional: true,
      },
    ],
    properties: [
      {
        name: 'state',
        title: 'State',
        description: '켜짐 여부와 상호작용, 반영 진행을 나타내요.',
        display: 'grid',
        options: [
          { value: 'off' },
          { value: 'on' },
          { value: 'hover', note: '포인터가 올라간 동안' },
          { value: 'focus', note: '키보드 포커스. 항상 보여야 해요' },
          { value: 'disabled', note: '지금 상태를 바꿀 수 없음' },
          {
            value: 'pending',
            note: '반영을 기다리는 동안. 손잡이가 Spinner로 바뀌고 다시 누를 수 없어요',
          },
        ],
      },
      {
        name: 'layout',
        title: 'Layout',
        description: '라벨과 설명을 붙이는 방식을 정해요.',
        display: 'row',
        options: [
          { value: 'standalone', note: '표의 행처럼 라벨이 다른 곳에 이미 있을 때' },
          { value: 'with-label', note: '기본. 라벨 전체가 눌리는 자리예요' },
          { value: 'with-description', note: '라벨만으로 부족할 때 아래에 설명을 더해요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'form-with-save',
        title: 'Form with save button',
        body: '저장 버튼이 있는 폼에서는 Switch 대신 Checkbox를 써요. 저장을 누르기 전까지 아무것도 바뀌지 않아야 하는데, Switch는 누르는 즉시 반영되어 그 약속을 어겨요.',
        do: ['저장 버튼이 있는 폼에는 Checkbox를 써요', '즉시 반영해도 되는 자리에만 Switch를 써요'],
        dont: ['저장을 눌러야 반영되는 폼 안에 Switch를 두지 않아요'],
      },
      {
        id: 'irreversible',
        title: 'Irreversible actions',
        body: '되돌리기 어려운 동작에는 Switch를 쓰지 않아요. 실수로 눌러도 즉시 반영되므로 후회할 틈이 없어요.',
        do: ['가역적인 설정에만 Switch를 써요', '되돌리기 어려우면 Dialog로 한 번 더 확인해요'],
        dont: ['삭제나 결제처럼 되돌릴 수 없는 동작에 Switch를 쓰지 않아요'],
      },
      {
        id: 'label-wording',
        title: 'Label wording',
        body: '라벨은 켜진 상태를 뜻하는 말로 적어요. 꺼진 상태를 기준으로 적으면 Switch가 켜졌을 때 라벨과 상태가 서로 반대로 읽혀요.',
        do: ["'알림 받기'처럼 켜진 상태를 뜻하는 말을 써요"],
        dont: ["'알림 끄기'처럼 꺼진 상태를 뜻하는 말을 라벨로 쓰지 않아요"],
      },
      {
        id: 'pending-feedback',
        title: 'Pending feedback',
        body: '반영을 기다리는 동안은 손잡이 자리에 Spinner를 보여요. 트랙 전체를 흐리게 하면 disabled와 구분되지 않으므로, 손잡이라는 좁은 자리에서만 움직임을 주고 트랙의 색은 목표 상태를 그대로 보여요.',
        do: ['손잡이를 Spinner로 바꾸고 트랙은 목표 상태의 색을 유지해요', '반영이 끝나기 전까지 다시 누르지 못하게 막아요'],
        dont: ['트랙 전체를 흐리게 해 disabled처럼 보이게 하지 않아요'],
      },
      {
        id: 'shared-rules',
        title: 'Shared rules',
        body: 'Checkbox, Radio와 포커스 링을 공유해요. 포커스 링은 셋이 같은 모양이에요. 자세한 규칙은 Foundations의 State 문서를 따라요.',
      },
    ],
    usage: [
      { id: 'notification-toggle', title: '알림 켜기', note: '켜진 상태를 뜻하는 라벨과 함께 즉시 반영해요' },
      { id: 'visibility', title: '공개 여부', note: '누르는 즉시 다른 사용자에게 보이거나 감춰져요' },
      { id: 'auto-renew', title: '자동 갱신', note: '설명을 더해 무엇이 자동으로 일어나는지 알려요' },
      { id: 'row-toggle', title: '표의 행 안 토글', note: '라벨 없이 트랙만 두고 스크린리더용 이름을 따로 붙여요' },
    ],
    cases: [
      { id: 'update-failed', title: '반영이 실패한 경우', note: '이전 상태로 되돌리고 실패를 알려요' },
      { id: 'locked', title: '권한이 없어 잠긴 경우', note: 'disabled로 두고 이유를 근처에 적어요' },
      { id: 'long-label', title: '라벨이 긴 경우', note: '라벨은 줄바꿈하고 트랙 위치는 그대로 둬요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '라벨이 줄바꿈되어도 트랙과의 정렬은 유지돼요' },
    ],
    verified: true,
  },
  {
    id: 'textarea',
    name: 'Textarea',
    aliases: ['텍스트 영역', '여러 줄', 'multiline', '메모', '긴 글'],
    category: 'inputs',
    status: 'stable',
    addedIn: 'v0.8.0',
    changedIn: 'v0.32.0',
    purpose: '여러 줄짜리 값을 직접 입력하도록 해요. 한 줄이면 Input을 써요.',
    whenToUse: [
      '메모, 사유처럼 여러 줄짜리 값을 직접 입력할 때 써요.',
    ],
    whenNotToUse: [
      '한 줄이면 Input을 써요.',
    ],
    accessibility: [
      '테두리, 포커스 링, 오류 표현은 Input과 같아요. 글자 수 제한이 있으면 남은 수를 함께 보여요.',
    ],
    related: [
      { id: 'input', why: '한 줄일 때' },
      { id: 'field', why: '라벨과 오류를 이을 때' },
    ],
    anatomy: [
      {
        part: 'container',
        label: 'Container',
        note: '테두리는 border-input, 최소 높이는 min-h-20, 모서리는 radius-md',
      },
      {
        part: 'value',
        label: 'Value',
        note: '사용자가 입력한 값. text-body-2-regular. 비어 있으면 이 자리에 자리표시자가 대신 보여요',
      },
      {
        part: 'handle',
        label: 'Resize Handle',
        note: 'resize가 vertical일 때 우측 하단에 브라우저가 그리는 손잡이. 별도 DOM 요소가 아니라 지시선은 없어요',
        optional: true,
      },
      {
        part: 'char-count',
        label: 'Character Count',
        note: '글자 수 제한이 있을 때 남은 수를 보여요. text-muted-foreground / text-caption-1-regular',
        optional: true,
      },
    ],
    properties: [
      {
        name: 'state',
        title: 'State',
        description: '상호작용과 값의 상태를 나타내요.',
        display: 'grid',
        options: [
          { value: 'default' },
          { value: 'hover', note: '포인터가 올라간 동안' },
          { value: 'focus', note: '키보드 포커스. 항상 보여야 해요' },
          { value: 'disabled', note: '지금 값을 바꿀 수 없음' },
          { value: 'invalid', note: 'aria-invalid로 나타내요. 테두리 색과 문구를 함께 써요' },
          {
            value: 'readonly',
            note: '값을 읽고 복사할 수 있으나 고칠 수 없어요. disabled와 달라요',
          },
        ],
      },
      {
        name: 'resize',
        title: 'Resize',
        description: '사용자가 크기를 조절할 수 있는 방향을 정해요. size 축 대신 이 축을 둬요.',
        display: 'row',
        options: [
          { value: 'none', note: '자리가 정해진 곳. 표 안, 좁은 패널' },
          { value: 'vertical', note: '세로로만 늘릴 수 있어요. 기본' },
          { value: 'auto', note: '내용에 맞춰 자라요. field-sizing-content를 써요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'no-horizontal-resize',
        title: 'No horizontal resize',
        body: '가로 크기 조절은 허용하지 않아요. 폭이 바뀌면 옆 요소와의 정렬이 흐트러지고 폼의 레이아웃이 무너져요.',
        do: ['세로로만 크기를 조절하게 해요', '내용에 따라 자라야 하면 resize를 auto로 둬요'],
        dont: ['className으로 가로 크기 조절을 강제로 허용하지 않아요'],
      },
      {
        id: 'min-height',
        title: 'Min height',
        body: '최소 높이는 기대하는 글의 길이에 맞춰요. 여러 문단이 오가는 자리에 기본 높이만 두면 계속 스크롤하며 써야 해요.',
        do: ['긴 본문이 예상되면 min-height를 늘려요', '짧은 메모는 기본 높이로 충분해요'],
        dont: ['글의 길이와 무관하게 모든 Textarea를 같은 높이로 두지 않아요'],
      },
      {
        id: 'character-limit',
        title: 'Character limit',
        body: '글자 수 제한이 있으면 남은 수를 함께 보여요. 제한을 넘기면 그 사실이 먼저 눈에 띄어야 해요.',
        do: ['입력 칸 아래에 남은 글자 수를 보여요', '제한을 넘으면 색으로 알려요'],
        dont: ['제한이 있는데 남은 수를 보이지 않아요'],
      },
      {
        id: 'shared-rules',
        title: 'Shared rules',
        body: 'Input과 테두리, 포커스 링, 오류 표현을 공유해요. inputVariants를 그대로 재사용하므로 두 컴포넌트의 테두리 색과 포커스 링은 항상 같은 모양이에요. 오류는 aria-invalid로 나타내고 색과 문구를 함께 써요.',
      },
    ],
    usage: [
      { id: 'memo', title: '메모', note: '내부용 짧은 기록. 기본 높이로 충분해요' },
      {
        id: 'rejection-reason',
        title: '반려 사유',
        note: '다음 사람이 무엇을 고쳐야 하는지 알 수 있게 구체적으로 적도록 안내해요',
      },
      { id: 'notice-body', title: '공지 본문', note: '여러 문단이 될 수 있으므로 최소 높이를 넉넉히 둬요' },
      { id: 'address-supplement', title: '주소 보조', note: '한 줄로도 충분하지만 긴 입력을 막지 않아요' },
    ],
    cases: [
      { id: 'very-long-text', title: '아주 긴 글', note: '세로로 스크롤되고 가로로는 늘어나지 않아요' },
      { id: 'over-limit', title: '글자 수 초과', note: '남은 수가 음수로 바뀌고 색으로 알려요' },
      {
        id: 'readonly',
        title: '읽기 전용',
        note: '값을 읽고 복사할 수 있으나 고칠 수 없어요. disabled와 달라요',
      },
      { id: 'narrow-screen', title: '좁은 화면', note: '기본 폭이 부모를 채우므로 별도 처리가 필요 없어요' },
    ],
    verified: true,
  },
  {
    id: 'app-shell',
    name: 'App Shell',
    aliases: ['앱 셸', '레이아웃 셸', '사이드바 레이아웃', 'shell', 'layout shell', 'sidebar layout'],
    category: 'navigation',
    status: 'stable',
    addedIn: 'v0.21.0',
    changedIn: 'v0.32.0',
    purpose: '사이드바 내비게이션과 컨텐츠 영역을 갖는 반응형 레이아웃 셸이에요. md 이상은 고정 사이드바, 그 아래는 상단 바와 햄버거 버튼으로 여는 Sheet 메뉴로 바뀌어요. 메뉴는 평평한 목록으로도, 접고 펴는 묶음으로도 써요. 위 바에 큰 갈래를 두고 오른쪽에 목차 자리를 두는 header 배치도 있어요.',
    whenToUse: [
      '사이드바 내비와 본문으로 어드민 화면 전체를 감쌀 때 써요.',
      '갈래가 여럿이고 갈래마다 메뉴가 길면 header 배치를 써요.',
    ],
    whenNotToUse: [
      '모바일에서 메뉴를 가로 스크롤 pill로 늘어놓지 않아요.',
    ],
    accessibility: [
      '지금 항목은 aria-current="page"로, 묶음의 열림은 aria-expanded로 알려요.',
      '좁은 화면의 메뉴는 Sheet 안에 세로 목록으로 둬요.',
      'Tab을 처음 누르면 왼쪽 위에 본문으로 건너뛰기 링크가 떠요. 누르면 메뉴를 지나치지 않고 본문(main)으로 포커스가 옮겨가요. 주소의 #은 바꾸지 않아요.',
    ],
    related: [
      { id: 'sheet', why: '좁은 화면의 메뉴 서랍' },
      { id: 'page-header', why: '본문 맨 위 제목 영역' },
      { id: 'breadcrumb', why: '지금 위치' },
    ],
    anatomy: [],
    properties: [
      {
        name: 'layout',
        title: 'Layout',
        description: '로고와 메뉴를 어디에 세울지 정해요. 갈래가 하나면 sidebar, 갈래가 여럿이고 갈래마다 메뉴가 길면 header를 써요.',
        display: 'row',
        options: [
          { value: 'sidebar', note: '기본. 로고, 메뉴, 전역 동작이 왼쪽 사이드바 한 줄기에 서요' },
          {
            value: 'header',
            note: '위 바에 로고, 큰 갈래(topNav), 전역 동작을 두고, 왼쪽에는 지금 갈래의 메뉴만, 본문 오른쪽에는 aside(목차 자리)를 둬요. 좁은 화면에서도 위 바는 그대로 서고 본문만 굴러요',
          },
        ],
      },
      {
        name: 'nav',
        title: 'Nav',
        description: '사이드바 내비 목록이 있을지 정해요. 비우면 사이드바에서 nav 영역 자체가 사라져요.',
        display: 'row',
        options: [
          { value: 'with-items', note: '기본. 섹션을 오갈 수 있는 목록을 보여요' },
          { value: 'grouped', note: '메뉴가 많을 때. 묶음 제목을 눌러 접고 펴고, 지금 화면의 묶음은 펼친 채 시작해요' },
          { value: 'empty', note: '단일 화면 도구처럼 오갈 섹션이 없을 때. actions는 하단에 고정돼요' },
        ],
      },
      {
        name: 'actions',
        title: 'Actions',
        description: '사이드바 하단(md 이상) / 상단 바 우측(모바일)에 놓일 영역이 있을지 정해요.',
        display: 'row',
        options: [
          { value: 'shown', note: '테마 토글 같은 전역 동작을 둘 때' },
          { value: 'hidden', note: '기본' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'must-keep-md-h-svh',
        title: 'Viewport height',
        body: 'md:h-svh와 min-h-0을 유지해요. 루트에 min-h-svh를 쓰면 콘텐츠가 넘칠 때 셸 자체가 늘어나 버려 main이 "넘칠 일 없는 상자"가 되고 main의 overflow-y-auto가 죽어요(사이드바 내비를 눌러도 main.scrollTop이 0에 고정되는 형태로 드러남). md:h-svh로 md 이상에서만 뷰포트 높이로 못 박고 main에 min-h-0을 둬야 실제 경계를 가진 스크롤 컨테이너가 돼요.',
        do: ['루트에 md:h-svh, main에 min-h-0을 그대로 유지해요'],
        dont: ['min-h-svh로 되돌리지 않아요. 콘솔 에러 없이 내비게이션만 조용히 고장나요'],
      },
      {
        id: 'mobile-vertical-list-not-pills',
        title: 'Mobile menu',
        body: '모바일에서 가로 스크롤 pill 목록으로 되돌리지 않아요. 항목이 5~6개일 땐 가로 스크롤 pill도 괜찮아 보이지만, 실제로 10개가 넘는 nav에서는 한 화면에 2~3개만 보이고 나머지는 옆으로 밀어야 찾을 수 있어 데스크톱 사이드바보다 오히려 불편해져요. 항목 수가 늘어도 무너지지 않는 표준 패턴은 햄버거 버튼으로 여는 세로 목록 Sheet예요.',
        do: ['모바일은 햄버거 버튼으로 Sheet를 열어 사이드바와 같은 세로 목록을 보여요'],
        dont: ['nav 항목을 상단에 가로 스크롤 pill로 나열하지 않아요'],
      },
      {
        id: 'layers-without-lines',
        title: 'Layers without lines',
        body: '틀의 층은 면으로 갈라요. 두 배치 모두 바탕은 canvas, 사이드바와 위 바는 구획이라 card 면으로 얹어요. 라이트와 다크 모두 위 층일수록 밝아 면의 밝기만으로 갈리므로, 사이드바 오른쪽 선과 위 바 아래 선을 두지 않아요. 본문의 길잡이(목차)는 aside에 두어 같은 바탕 위에 놓아요.',
        do: ['틀을 가르는 일은 App Shell의 면에 맡기고, 본문 안 구획은 Card surface로 얹어요'],
        dont: ['사이드바나 위 바에 border를 다시 그어 층을 가르지 않아요'],
      },
      {
        id: 'mobile-drawer',
        title: 'Header drawer',
        body: 'header 배치에서는 위 바의 햄버거 버튼으로 화면 폭을 다 채우는 서랍을 열어요. 지금 갈래의 메뉴가 먼저 보이고, 뒤로 가면 큰 갈래 목록이 나와요. 다른 갈래를 눌러도 이동하지 않고 그 갈래의 메뉴를 먼저 펼쳐요. 서랍을 열면 지금 항목이 보이게 목록을 굴려요. 서랍은 화면 폭으로 바뀌는 배치라 문서 안 상자에서는 보일 수 없고, 이 문서 사이트를 좁은 화면에서 열면 그대로 볼 수 있어요.',
      },
    ],
    usage: [
      { id: 'admin-dashboard-shell', title: '어드민 대시보드 전체 레이아웃', note: '사이드바 내비 + 우측 컨텐츠로 어드민 화면 전체를 감싸요' },
      {
        id: 'docs-site-shell',
        title: '갈래가 여럿인 화면',
        wide: true,
        note: "layout=\"header\"로 위 바에 큰 갈래를 두고, 왼쪽에는 지금 갈래의 메뉴를 둬요. 지금 보는 이 문서 사이트의 틀이 이 배치예요. 본문 오른쪽 목차는 aside로 넣고 xl 이상에서만 보여요",
      },
    ],
    cases: [
      { id: 'no-nav', title: 'nav가 없는 경우', note: '사이드바의 nav 영역을 생략하고 actions를 하단에 고정해요' },
      { id: 'many-nav-items', title: 'nav 항목이 많은 경우', note: '사이드바는 스크롤로, 모바일은 Sheet 세로 목록으로 전부 보여줘요' },
      {
        id: 'grouped-nav',
        title: '메뉴 묶음',
        note: "nav에 { id, label, items }인 묶음을 넣어요. 지금 화면(activeId)이 든 묶음은 펼친 채 시작하고, 나머지는 제목을 눌러 펼쳐요. 펼친 묶음을 부모가 쥐려면 openGroups와 onOpenGroupsChange를 줘요",
      },
      {
        id: 'links-and-badges',
        title: '링크 항목과 표시',
        note: '항목에 href를 주면 링크가 되어 새 탭으로 열기가 살아 있어요. 그냥 누르면 onNavigate로 라우터가 옮겨요. badge로 이름 끝에 새 소식 점 같은 짧은 표시를 붙이고, children으로 접지 않는 하위 항목을 한 칸 들여 둬요',
      },
      {
        id: 'long-labels',
        title: '긴 메뉴 이름',
        note: '한 줄에서 말줄임하고, 잘린 이름에 마우스나 포커스를 두면 Tooltip으로 전체 이름을 보여요. 메뉴에 가로 스크롤은 생기지 않아요',
      },
    ],
    verified: true,
  },
  {
    id: 'breadcrumb',
    name: 'Breadcrumb',
    aliases: ['경로', '빵부스러기', 'path', '위치'],
    category: 'navigation',
    status: 'stable',
    addedIn: 'v0.8.0',
    changedIn: 'v0.32.0',
    purpose: '지금 어디에 있는지와 어떻게 왔는지를 보여요. 뒤로 가기의 대체물로 쓰지 않아요.',
    whenToUse: [
      '계층이 있는 화면에서 지금 어디에 있는지와 어떻게 왔는지 보일 때 써요.',
    ],
    whenNotToUse: [
      '뒤로 가기의 대체물로 쓰지 않아요.',
    ],
    accessibility: [
      'nav에 aria-label을 달고, 마지막 항목은 링크가 아니라 aria-current="page"예요.',
      '구분 기호는 aria-hidden으로 읽지 않아요.',
    ],
    related: [
      { id: 'page-header', why: '제목 영역 위에 놓일 때' },
    ],
    anatomy: [
      {
        part: 'list',
        label: 'List',
        note: '가로로 늘어선 목록. nav aria-label로 감싸고 안은 ol이에요',
      },
      {
        part: 'item',
        label: 'Item',
        note: '지나온 계층으로 가는 링크. text-body-2-regular, text-muted-foreground, hover에서 text-foreground',
      },
      {
        part: 'separator',
        label: 'Separator',
        note: '항목 사이의 구분 기호. aria-hidden으로 스크린리더가 읽지 않아요',
      },
      {
        part: 'collapsed',
        label: 'Collapsed',
        note: '줄어든 가운데 계층의 자리. truncated에서만 나타나는 부위예요',
        optional: true,
      },
      {
        part: 'current',
        label: 'Current',
        note: '지금 위치. 링크가 아닌 span이고 aria-current="page"를 달아요',
      },
    ],
    properties: [
      {
        name: 'state',
        title: 'State',
        description: '계층을 모두 보일지 가운데를 줄일지 정해요.',
        display: 'grid',
        options: [
          { value: 'default', note: '계층이 넷 이하일 때' },
          { value: 'truncated', note: '계층이 넷을 넘어 가운데를 줄임표로 접었을 때' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'last-item-not-link',
        title: 'Last item is not a link',
        body: '마지막 항목은 지금 위치이므로 링크가 아니에요. 누를 수 있는 것처럼 보이면 눌러도 반응이 없어 혼란을 줘요.',
        do: ['마지막 항목은 span과 aria-current로 나타내요', '나머지 항목과 다른 스타일로 구분해요'],
        dont: ['마지막 항목을 앞의 항목과 똑같은 링크로 두지 않아요'],
      },
      {
        id: 'truncate-deep-hierarchy',
        title: 'Truncate deep hierarchy',
        body: '계층이 넷을 넘으면 가운데를 줄여요. 모든 계층을 한 줄에 나열하면 길어져서 정작 지금 위치를 찾기 어려워져요.',
        do: ['첫 항목과 마지막 항목만 남기고 가운데는 줄임표로 접어요'],
        dont: ['계층이 깊다고 모든 단계를 한 줄에 그대로 나열하지 않아요'],
      },
      {
        id: 'not-a-back-button',
        title: 'Not a back button',
        body: 'Breadcrumb은 뒤로 가기의 대체물이 아니에요. 방문한 순서가 아니라 콘텐츠의 계층 구조를 보여줘요.',
        do: ['URL이 나타내는 계층 구조를 그대로 보여줘요'],
        dont: ['브라우저 히스토리를 대신하는 용도로 쓰지 않아요'],
      },
    ],
    usage: [
      { id: 'detail-header', title: '상세 화면 상단', note: '지금 보는 항목이 어느 목록에서 왔는지 알려요' },
      { id: 'settings-subpage', title: '설정 하위', note: '설정 안의 세부 메뉴 위치를 보여요' },
      { id: 'nested-list', title: '중첩된 목록', note: '폴더처럼 계층을 오가는 목록에서 위치를 보여요' },
      { id: 'from-search-result', title: '검색 결과에서 들어간 경우', note: '검색 결과로 되돌아가는 경로를 남겨요' },
    ],
    cases: [
      { id: 'long-name', title: '이름이 아주 긴 경우', note: '줄바꿈하지 않고 끝을 줄임표로 잘라요' },
      { id: 'deep-hierarchy', title: '계층이 깊은 경우', note: '첫 항목과 마지막 항목만 남기고 가운데를 접어요' },
      { id: 'top-level', title: '최상위인 경우', note: '갈 곳이 없으므로 Breadcrumb 자체를 생략하는 편이 나아요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '자리가 부족하면 다음 줄로 넘어가요' },
    ],
    verified: true,
  },
  {
    id: 'command',
    name: 'Command',
    aliases: ['커맨드', '명령 팔레트', 'command palette', '빠른 이동', '검색', 'cmdk'],
    category: 'navigation',
    status: 'stable',
    addedIn: 'v0.12.0',
    changedIn: 'v0.32.0',
    purpose:
      '검색해서 곧장 실행해요. 값을 골라 폼에 담으면 Combobox고, 어딘가로 가거나 동작을 실행하면 Command예요. cmdk 없이 Dialog와 이 저장소의 순수 함수만으로 세웠어요.',
    whenToUse: [
      '검색해서 곧장 어딘가로 가거나 동작을 실행할 때 써요.',
    ],
    whenNotToUse: [
      '고른 값을 폼에 담으면 Combobox를 써요.',
    ],
    accessibility: [
      '검색 칸이 role="combobox", 목록이 role="listbox"이고, 짚은 항목은 aria-activedescendant가 알려요.',
      '위아래 이동은 묶음 경계를 넘어 이어져요.',
    ],
    related: [
      { id: 'combobox', why: '값을 골라 폼에 담을 때' },
      { id: 'dialog', why: 'CommandDialog가 뜨는 표면' },
    ],
    anatomy: [
      {
        part: 'search',
        label: 'Search',
        note: '검색 칸. 왼쪽에 Search 아이콘(14px, size 속성)이 있고 아래 목록과 테두리로 나뉘어요. 위아래 화살표로 짚은 자리를 옮기고 Enter로 실행해요',
      },
      {
        part: 'list',
        label: 'List',
        note: '걸러진 항목이 담기는 자리. role=listbox이고 세로로 스크롤돼요',
      },
      {
        part: 'group-label',
        label: 'Group label',
        note: '항목이 속한 묶음의 이름표. 이름표가 없는 항목은 이 부위 없이 곧장 나열돼요',
        optional: true,
      },
      {
        part: 'item',
        label: 'Item',
        note: '실행할 수 있는 낱개 항목. role=option이고 지금 짚은 항목은 aria-activedescendant가 알려요',
      },
      {
        part: 'empty-message',
        label: 'Empty message',
        note: '걸러진 결과가 없을 때 목록 자리를 대신하는 문구. 결과가 있는 상태에서는 나타나지 않아요',
        optional: true,
      },
    ],
    properties: [
      {
        name: 'state',
        title: 'State',
        description: '질의에 따라 목록이 어떻게 달라지는지 보여요. 포털을 쓰지 않아 세 모습이 격자 안에 그대로 담겨요.',
        display: 'grid',
        options: [
          { value: 'default', note: '기본. 질의가 비어 전체가 보여요' },
          { value: 'filtered', note: '질의로 좁혀진 목록' },
          { value: 'empty', note: '맞는 것이 없어요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'distinguish-combobox',
        title: 'Distinguish from Combobox',
        body: '값을 골라 폼에 담으면 Combobox예요. 어딘가로 가거나 무언가를 실행하면 Command예요.',
        do: ['눌러서 곧장 실행되는 동작에는 Command를 써요', '검색해서 값 하나를 폼에 담을 때는 Combobox를 써요'],
        dont: ['실행되는 동작을 값처럼 트리거에 남겨 두지 않아요'],
      },
      {
        id: 'empty-state-teaches',
        title: 'Empty state teaches',
        body: '질의가 비었을 때 전체를 쏟지 않고 자주 쓰는 것이나 최근 것을 보여요.',
        do: ['빈 화면에 최근 항목처럼 무엇을 칠 수 있는지 보여줘요'],
        dont: ['빈 화면에 전체 목록을 쏟아 무엇부터 봐야 할지 알 수 없게 두지 않아요'],
      },
      {
        id: 'groups-are-labels',
        title: 'Groups are labels, not walls',
        body: '위아래 이동은 묶음 경계를 넘어 이어져요. 묶음마다 멈추면 아래쪽 묶음에 손이 닿지 않아요.',
        do: ['여러 묶음을 한 목록 안에 이름표로만 나눠요'],
        dont: ['묶음마다 목록을 따로 떼어 옮겨 다녀야 하게 만들지 않아요'],
      },
      {
        id: 'keywords-carry-aliases',
        title: 'Keywords carry aliases',
        body: "이름만으로는 사람이 치는 말에 닿지 않아요. '모달'로 Dialog를 찾으려면 항목이 그 말을 들고 있어야 해요.",
        do: ['항목마다 사람이 실제로 치는 다른 이름을 keywords로 함께 태워요'],
        dont: ['영문 이름 하나만 놓고 그 말을 몰라도 찾을 수 있으리라 기대하지 않아요'],
      },
    ],
    usage: [
      { id: 'quick-navigation', title: '빠른 이동', note: '문서 컴포넌트 목록에서 원하는 페이지로 곧장 이동해요' },
      { id: 'run-action', title: '동작 실행', note: '폼을 거치지 않고 자주 쓰는 동작을 곧바로 수행해요' },
      { id: 'column-picker', title: '표에서 보일 열 고르기', note: '고른 열이 바로 반영돼요. 값을 쌓아 두는 Combobox와 달라요' },
      { id: 'global-search', title: '전역 검색', note: '컴포넌트와 Foundations 문서를 한 자리에서 함께 찾아요' },
      {
        id: 'ranked-search',
        title: '순위를 정하는 검색 상자',
        note: '이름이나 별칭이 맞는 결과를 맨 앞 묶음에 올려요. filter로 거르는 순서와 묶음을 정하고, renderItem으로 결과 줄에 이름과 갈래를 함께 그려요. 이 문서 사이트의 검색 상자가 같은 방식이에요',
      },
    ],
    cases: [
      { id: 'no-results', title: '결과가 없는 경우', note: '검색어를 바꿔 보라는 안내를 함께 보여요' },
      { id: 'many-entries', title: '항목이 아주 많은 경우', note: '목록이 자리를 넘으면 목록 안에서 스크롤돼요' },
      { id: 'single-group', title: '묶음이 하나뿐인 경우', note: '묶음이 하나면 그 이름표 하나만 보여요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '검색 칸과 목록 모두 폭이 줄어도 넘치지 않아요' },
    ],
    verified: true,
  },
  {
    id: 'pagination',
    name: 'Pagination',
    aliases: ['페이지', '페이지네이션', '페이징', 'paging'],
    category: 'navigation',
    status: 'stable',
    addedIn: 'v0.8.0',
    changedIn: 'v0.32.0',
    purpose: '긴 목록을 나눠 보여요. 스크롤로 계속 불러오게 하려면 무한 스크롤을 써요.',
    whenToUse: [
      '긴 목록을 쪽으로 나눠 보일 때 써요.',
    ],
    whenNotToUse: [
      '페이지가 하나뿐이면 감춰요.',
    ],
    accessibility: [
      'nav에 aria-label을 달고, 더 갈 수 없는 방향의 버튼은 비활성으로 둬요.',
    ],
    related: [
      { id: 'data-table', why: '표 아래에 붙어 함께 쓸 때' },
      { id: 'table', why: '표 아래에 붙어 함께 쓸 때' },
    ],
    anatomy: [
      { part: 'previous', label: 'Previous', note: 'Button variant="outline" size="sm". 첫 페이지에서 비활성' },
      {
        part: 'page-numbers',
        label: 'Page Numbers',
        note: '페이지 번호 버튼의 묶음. 현재 페이지만 variant="default", 나머지는 variant="ghost". variant가 simple이면 나타나지 않아요',
        optional: true,
      },
      { part: 'next', label: 'Next', note: 'Button variant="outline" size="sm". 마지막 페이지에서 비활성' },
      { part: 'per-page', label: 'Per Page', note: '페이지당 개수를 보이는 문구' },
      { part: 'total-count', label: 'Total Count', note: '전체 개수를 보이는 문구' },
    ],
    properties: [
      {
        name: 'variant',
        title: 'Variant',
        description: '페이지 번호를 낱개로 보일지 위치만 보일지 정해요.',
        display: 'row',
        options: [
          { value: 'numbered', note: '페이지 번호를 낱개 버튼으로 늘어놓아요. 기본' },
          { value: 'simple', note: "'3 / 5 페이지'처럼 위치만 보여요. 페이지 수가 아주 많을 때" },
        ],
      },
      {
        name: 'state',
        title: 'State',
        description: '지금 페이지의 위치에 따라 이전, 다음 버튼의 활성 여부가 달라져요.',
        display: 'grid',
        options: [
          { value: 'default', note: '첫 페이지도 마지막 페이지도 아닐 때. 이전, 다음 모두 활성' },
          { value: 'first-page', note: '첫 페이지. 이전이 비활성' },
          { value: 'last-page', note: '마지막 페이지. 다음이 비활성' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'show-total-count',
        title: 'Show total count',
        body: '전체 개수를 함께 보여요. 페이지 수만 보이면 전체가 얼마나 되는지 가늠할 수 없어요.',
        do: ["'총 47개'처럼 전체 개수를 페이지 이동 옆에 둬요"],
        dont: ['이동 버튼만 두고 전체 개수를 생략하지 않아요'],
      },
      {
        id: 'disable-edge-buttons',
        title: 'Disable edge buttons',
        body: '첫 페이지와 마지막 페이지에서는 더 갈 수 없는 방향의 버튼을 비활성으로 둬요. 눌러도 아무 일이 일어나지 않는 버튼은 오작동처럼 보여요.',
        do: ['첫 페이지에서 이전을, 마지막 페이지에서 다음을 비활성으로 둬요'],
        dont: ['더 갈 곳이 없는데 버튼을 계속 눌리는 상태로 두지 않아요'],
      },
      {
        id: 'hide-single-page',
        title: 'Hide when single page',
        body: '페이지가 하나뿐이면 Pagination 자체를 감춰요. 옮겨 갈 곳이 없는데 이동 버튼을 보이면 쓸모없는 자리만 차지해요.',
        do: ['목록 전체가 한 페이지에 다 들어가면 Pagination을 렌더링하지 않아요'],
        dont: ['페이지가 하나뿐인데 두 버튼을 모두 비활성으로 둔 채 자리를 차지하게 두지 않아요'],
      },
    ],
    usage: [
      { id: 'below-table', title: '표 아래', note: '표의 행 수와 전체 개수를 함께 보여요' },
      { id: 'below-card-list', title: '카드 목록 아래', note: '카드가 여러 줄일 때 목록 끝에 둬요' },
      { id: 'log', title: '로그', note: '전체 개수를 가늠하기 어려우면 simple을 써요' },
      { id: 'search-result', title: '검색 결과', note: '검색된 전체 건수를 함께 보여요' },
    ],
    cases: [
      { id: 'unknown-total', title: '전체 개수를 모르는 경우', note: '전체 개수와 페이지 번호를 빼고 이전, 다음만 남겨요' },
      { id: 'many-pages', title: '페이지가 아주 많은 경우', note: '가운데 번호를 줄임표로 접어요' },
      { id: 'no-results', title: '결과가 없는 경우', note: '보일 항목이 없으므로 Pagination도 함께 생략해요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '자리가 부족하면 다음 줄로 넘어가요' },
    ],
    verified: true,
  },
  {
    id: 'steps',
    name: 'Steps',
    aliases: ['단계', '스텝', '스테퍼', 'stepper', '마법사', 'wizard'],
    category: 'navigation',
    status: 'stable',
    addedIn: 'v0.9.0',
    changedIn: 'v0.32.0',
    purpose:
      '여러 단계로 이루어진 흐름에서 지금 단계와 전체 진행 상태를 보여요. state는 단계 하나의 상태이므로 Steps가 현재 단계 번호로 계산하지 않고 각 Step이 직접 받아요.',
    whenToUse: [
      '여러 단계로 이루어진 흐름에서 지금 단계와 전체 진행을 보일 때 써요. 단계는 셋에서 다섯 사이로 둬요.',
    ],
    whenNotToUse: [
      '진행률 막대와 함께 쓰지 않아요.',
    ],
    accessibility: [
      '지금 단계는 aria-current="step"으로 알리고, 색과 모양 둘로 구별해요.',
    ],
    related: [
      { id: 'progress', why: '단계 없이 비율만 보일 때' },
    ],
    anatomy: [
      {
        part: 'container',
        label: 'Container',
        note: 'ol. orientation에 따라 가로 또는 세로로 늘어놓아요',
      },
      {
        part: 'step',
        label: 'Step',
        note: 'li. state를 직접 받아요. 자기가 몇 번째인지, 전체가 몇 개인지 몰라도 돼요',
      },
      {
        part: 'indicator',
        label: 'Indicator',
        note: 'state에 따라 테두리 원, 채운 원, 체크 아이콘, X 아이콘으로 달라져요',
      },
      { part: 'label', label: 'Label', note: '단계 이름 한 줄' },
      {
        part: 'description',
        label: 'Description',
        note: '단계를 보충하는 설명',
        optional: true,
      },
      {
        part: 'connector',
        label: 'Connector',
        note: '다음 단계로 이어지는 선. 마지막 단계 뒤에는 없어요',
      },
    ],
    properties: [
      {
        name: 'orientation',
        title: 'Orientation',
        description: '단계를 가로로 늘어놓을지 세로로 늘어놓을지 정해요.',
        display: 'row',
        options: [
          { value: 'horizontal', note: '기본. 가로로 늘어놓아요' },
          { value: 'vertical', note: '세로로 늘어놓아요' },
        ],
      },
      {
        name: 'size',
        title: 'Size',
        description:
          '원 한 변을 기준으로 원 안의 숫자와 아이콘, 라벨과 설명 글자, 원과 글자 사이 간격, 세로 방향의 단계 사이, 커넥터의 자리와 굵기를 함께 정해요. 놓이는 자리의 폭과 주변 글자 크기에 맞춰 골라요.',
        display: 'row',
        options: [
          {
            value: 'sm',
            note: '원 size-6, 라벨 text-label-2-medium, 설명 text-caption-1-regular. 어드민 처리 띠, 카드 머리, 사이드 패널처럼 좁은 자리에 써요',
          },
          {
            value: 'default',
            note: '기본. 원 size-8, 라벨 text-label-1-medium, 설명 text-caption-1-regular. 본문 폭을 쓰는 여러 단계 폼에 써요',
          },
          {
            value: 'lg',
            note: '원 size-10, 라벨 text-heading-2-semibold, 설명 text-body-3-regular, 커넥터 h-0.5. 설치 안내처럼 단계가 화면의 중심일 때 써요',
          },
        ],
      },
      {
        name: 'state',
        title: 'State',
        description: '단계 하나의 진행 상태를 나타내요. 격자의 칸마다 그 상태인 단계 하나를 보여요.',
        display: 'grid',
        options: [
          { value: 'pending', note: '아직 오지 않은 단계. 테두리 원과 숫자' },
          { value: 'current', note: "지금 하고 있는 단계. 채운 원과 숫자, aria-current='step'" },
          { value: 'complete', note: '끝난 단계. 채운 원과 체크 아이콘' },
          { value: 'error', note: '실패한 단계. 채운 원과 X 아이콘' },
        ],
      },
      {
        name: 'layout',
        title: 'Layout',
        description: '라벨만 보일지, 라벨 아래에 설명을 더할지 정해요.',
        display: 'row',
        options: [
          { value: 'label', note: '기본. 단계 이름만 보여요' },
          { value: 'with-description', note: '이름 아래에 설명을 한 줄 더해요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'color-and-shape',
        title: 'Color and shape',
        body: '현재 단계를 색과 모양 둘로 알려요. 색만 다르면 색을 구별하지 못하는 사람에게는 어디까지 왔는지 보이지 않아요. 끝난 단계는 체크 표시로, 지금 단계는 채운 원으로 갈라 보여요.',
        do: ['끝난 단계는 체크 아이콘으로, 지금 단계는 채운 원과 숫자로 갈라 보여요'],
        dont: ['색만 다르고 모양은 같은 원으로 단계 상태를 구별하지 않아요'],
      },
      {
        id: 'clickable-visited-only',
        title: 'Clickable visited steps only',
        body: '되돌아갈 수 있는 단계만 누를 수 있게 해요. 아직 지나지 않은 단계를 누를 수 있게 두면 건너뛸 수 있다고 오해해요.',
        do: ['complete 상태인 지난 단계만 누를 수 있게 해요'],
        dont: ['아직 오지 않은 pending 단계를 눌러 건너뛸 수 있게 두지 않아요'],
      },
      {
        id: 'step-count-range',
        title: 'Step count range',
        body: '단계를 셋에서 다섯 사이로 둬요. 둘이면 나눌 이유가 없고, 여섯을 넘으면 어디까지 왔는지 세어야 해요.',
        do: ['단계를 셋에서 다섯 사이로 나눠요'],
        dont: ['여섯을 넘는 단계를 한 Steps에 모두 늘어놓지 않아요'],
      },
      {
        id: 'no-progress-bar',
        title: 'No progress bar alongside',
        body: '진행률 막대와 함께 쓰지 않아요. 같은 것을 두 번 말해요.',
        do: ['단계 진행은 Steps 하나로만 보여요'],
        dont: ['Steps 옆에 진행률 막대를 나란히 두어 같은 정보를 반복하지 않아요'],
      },
      {
        id: 'size-by-place',
        title: 'Size by place',
        body: '크기는 놓이는 자리로 골라요. 제목, 안내 문구, 버튼과 한 줄에 서는 처리 띠처럼 좁은 자리에는 sm을 써요. 이때 Steps 폭은 Fixed(w-64)로 두고 각 단계는 Fill로 나눠요. 라벨만 className으로 줄이면 원과 커넥터는 그대로 커서 주변 글자보다 Steps가 먼저 눈에 들어와요.',
        do: ['좁은 자리에는 size="sm"을 넘겨 원, 글자, 간격을 함께 줄여요'],
        dont: ['StepLabel에 다른 Text Style을 덮어 라벨만 줄이지 않아요'],
      },
    ],
    usage: [
      {
        id: 'multi-step-form',
        title: '여러 단계 폼',
        note: '한 화면에 담기 어려운 입력을 단계로 나눠요',
      },
      {
        id: 'approval-flow-position',
        title: '승인 흐름의 현재 위치',
        note: '결재나 심사가 지금 어느 단계인지 보여요',
      },
      {
        id: 'processing-status',
        title: '처리 단계 표시',
        note: '주문이나 배송처럼 시간이 걸리는 처리 과정을 보여요',
      },
      {
        id: 'installation-guide',
        title: '설치 안내',
        note: '순서대로 따라야 하는 설치 절차를 안내해요',
      },
    ],
    cases: [
      {
        id: 'many-steps',
        title: '단계가 많은 경우',
        note: '다섯을 넘으면 한 단계씩 좁아져 라벨을 읽기 어려워져요',
      },
      { id: 'long-step-name', title: '단계 이름이 긴 경우', note: '줄바꿈되어 다음 줄로 이어져요' },
      {
        id: 'failed-step',
        title: '실패한 단계',
        note: 'error로 표시하고 그 뒤의 단계는 pending으로 남아요',
      },
      { id: 'narrow-screen', title: '좁은 화면', note: '가로 폭이 부족하면 라벨이 줄바꿈돼요' },
    ],
    verified: false,
  },
  {
    id: 'tabs',
    name: 'Tabs',
    aliases: ['탭', 'tab', '전환'],
    category: 'navigation',
    status: 'stable',
    addedIn: 'v0.8.0',
    changedIn: 'v0.32.0',
    purpose: '같은 자리에서 내용을 바꿔 보여요.',
    whenToUse: [
      '같은 자리에서 내용을 바꿔 보일 때 써요.',
    ],
    whenNotToUse: [
      '탭이 일곱을 넘으면 Select나 사이드 메뉴를 써요.',
      '같은 내용을 다르게 보이거나 거르면 Toggle Group을 써요.',
    ],
    accessibility: [
      '탭 목록, 탭, 패널의 역할과 화살표 이동은 Radix Tabs가 맡아요.',
      '탭 사이를 오갈 때 주소도 함께 바꿔요.',
    ],
    related: [
      { id: 'toggle-group', why: '같은 내용을 다르게 보일 때' },
    ],
    anatomy: [
      {
        part: 'list',
        label: 'List',
        note: "role='tablist'. 탭들을 감싸고 variant에 따라 밑줄이나 배경 그릇을 그려요",
      },
      {
        part: 'tab',
        label: 'Tab',
        note: "role='tab'. text-label-1-medium, 기본은 text-muted-foreground, 활성이면 text-foreground",
      },
      {
        part: 'active-indicator',
        label: 'Active Indicator',
        note: 'line은 탭 아래 h-0.5 밑줄(bg-primary), enclosed는 활성 탭의 bg-background와 그림자',
      },
      { part: 'panel', label: 'Panel', note: "role='tabpanel'. 선택된 탭의 내용을 담아요" },
    ],
    properties: [
      {
        name: 'variant',
        title: 'Variant',
        description: '활성 표시의 자리를 정해요.',
        display: 'row',
        options: [
          { value: 'line', note: '기본. 콘텐츠와 가벼운 경계로 이어질 때' },
          { value: 'enclosed', note: '탭 자체가 그릇처럼 보여 구분된 패널 여럿을 다룰 때' },
        ],
      },
      {
        name: 'state',
        title: 'State',
        description: '탭 하나의 선택 여부와 상호작용을 나타내요.',
        display: 'grid',
        options: [
          { value: 'default' },
          { value: 'active', note: '지금 열려 있는 탭' },
          { value: 'hover', note: '포인터가 올라간 동안. 활성 탭에서는 보이지 않아요' },
          { value: 'focus', note: '키보드 포커스. 항상 보여야 해요' },
          { value: 'disabled', note: '지금 고를 수 없음' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'url-sync',
        title: 'URL synchronization',
        body: '탭 사이를 오갈 때 주소가 함께 바뀌어야 해요. 새로고침하거나 링크를 공유해도 같은 탭이 열려 있어야 해요.',
        do: ['탭 값을 주소의 경로나 쿼리와 동기화해요', '주소로 바로 들어왔을 때 그 탭이 먼저 열리게 해요'],
        dont: ['탭 상태를 컴포넌트 안에만 두고 주소와 연결하지 않아요'],
      },
      {
        id: 'noun-naming',
        title: 'Tab naming',
        body: '탭 이름은 명사로 적어요. 동사로 적으면 탭이 지금 눌러야 하는 동작처럼 보여요.',
        do: ["'개요'처럼 명사로 적어요"],
        dont: ["'개요 보기'처럼 동사를 붙이지 않아요"],
      },
      {
        id: 'tab-count-limit',
        title: 'Tab count limit',
        body: '탭이 일곱을 넘으면 Tabs 대신 다른 구조(Select나 사이드 메뉴)를 써요. 너무 많으면 한 줄에 담기 어렵고 훑어보기도 힘들어요.',
        do: ['탭이 일곱 이하일 때 Tabs를 써요'],
        dont: ['탭이 일곱을 넘는데 한 줄에 욱여넣지 않아요'],
      },
      {
        id: 'shared-rules',
        title: 'Shared rules',
        body: '포커스 링은 다른 컨트롤과 같은 모양이에요. 자세한 규칙은 Foundations의 State 문서를 따라요.',
      },
    ],
    usage: [
      { id: 'detail-sections', title: '상세 화면의 정보 구분', note: '한 대상의 여러 면을 같은 자리에서 오가며 봐요' },
      { id: 'settings-groups', title: '설정 묶음', note: '주제별로 나눈 설정을 한 화면에서 전환해요' },
      { id: 'log-types', title: '로그 종류', note: '종류가 정해져 있고 한 번에 하나씩만 봐요' },
      { id: 'period-stats', title: '기간별 통계', note: '일간, 주간, 월간처럼 같은 화면을 다른 기준으로 봐요' },
    ],
    cases: [
      { id: 'long-tab-name', title: '탭 이름이 긴 경우', note: '줄바꿈하지 않고 한 줄로 두어 목록의 높이를 지켜요' },
      { id: 'overflow-tabs', title: '탭이 화면보다 많은 경우', note: '목록이 가로로 스크롤되고 밑줄은 스크롤을 따라가요' },
      { id: 'tab-with-badge', title: 'Badge가 붙는 경우', note: '탭 이름 뒤에 붙여 개수나 상태를 함께 알려요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '탭이 줄어들지 않고 가로 스크롤로 대응해요' },
    ],
    verified: true,
  },
  {
    id: 'accordion',
    name: 'Accordion',
    aliases: ['아코디언', '접기', '펼치기', 'collapse', 'expander', '토글 목록'],
    category: 'data-display',
    status: 'stable',
    addedIn: 'v0.9.0',
    changedIn: 'v0.32.0',
    purpose:
      '여러 항목 중 필요한 것만 펼쳐 한 번에 필요한 만큼만 보여요. 포털을 쓰지 않고 페이지를 잠그지 않아 expanded를 defaultValue로 그대로 보일 수 있어요.',
    whenToUse: [
      '여러 항목 중 필요한 것만 펼쳐 보일 때 써요.',
    ],
    whenNotToUse: [
      '중요한 내용을 접어 두지 않아요.',
      '화면 길이를 숨기려고 접지 않아요.',
    ],
    accessibility: [
      '트리거는 헤딩으로 감싸지고, 펼침 상태와 키보드 이동은 Radix Accordion이 맡아요.',
    ],
    related: [
      { id: 'collapsible', why: '제목 층위를 새로 만들지 않고 하나만 접을 때' },
    ],
    anatomy: [
      { part: 'container', label: 'Container', note: 'Item들을 세로로 늘어놓아요' },
      {
        part: 'item',
        label: 'Item',
        note: 'Trigger와 Content를 감싸요. disabled를 직접 받아요',
      },
      {
        part: 'trigger',
        label: 'Trigger',
        note: "h3(AccordionHeader)로 감싼 버튼. 열림 여부를 오른쪽 화살표(ChevronDown)의 회전으로 함께 보여요",
      },
      {
        part: 'content',
        label: 'Content',
        note: '열렸을 때 보이는 내용. --radix-accordion-content-height로 높이를 여닫아요',
      },
    ],
    properties: [
      {
        name: 'variant',
        title: 'Variant',
        description: '항목 사이의 경계를 어떻게 보일지 정해요.',
        display: 'row',
        options: [
          { value: 'plain', note: '기본. 구분선 하나로 한 줄기처럼 이어져 보여요' },
          { value: 'bordered', note: '항목마다 테두리 상자로 서로 떨어져 보여요' },
        ],
      },
      {
        name: 'state',
        title: 'State',
        description: '항목 하나의 열림 여부와 상호작용을 나타내요.',
        display: 'grid',
        options: [
          { value: 'collapsed', note: '기본. 접힌 상태' },
          { value: 'expanded', note: '펼쳐진 상태. defaultValue로 보여요' },
          { value: 'disabled', note: '열고 닫을 수 없음' },
          { value: 'focus', note: '키보드 포커스. 항상 보여야 해요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'decide-single-or-multiple',
        title: 'Single or multiple',
        body: '한 번에 하나만 열지 여럿 열지 미리 정해요. 항목끼리 비교해야 하면 여럿, 한 줄기로 읽어야 하면 하나예요. type(single, multiple)은 쉬고 있는 모습에서 완전히 같아 이 문서의 축으로 두지 않아요.',
        do: [
          '항목끼리 비교해야 하면 여러 개를 동시에 열 수 있게 정해요',
          '순서대로 하나씩 읽어야 하면 한 번에 하나만 열리게 정해요',
        ],
        dont: ['정하지 않고 상황에 따라 동작을 바꾸지 않아요'],
      },
      {
        id: 'dont-hide-important-content',
        title: 'Important content',
        body: '중요한 내용을 접어 두지 않아요. 접힌 것은 없는 것과 같아요. 반드시 봐야 하는 내용은 펼쳐 둬요.',
        do: ['반드시 봐야 하는 내용은 Accordion 밖에 두거나 펼친 채로 둬요'],
        dont: ['중요한 안내를 접힌 Item 안에 숨겨 두지 않아요'],
      },
      {
        id: 'dont-hide-page-length',
        title: 'Page length',
        body: '접었다 펴는 것으로 화면 길이를 숨기지 않아요. 내용이 너무 많으면 접을 것이 아니라 나눌 곳이에요.',
        do: ['한 항목의 내용은 한눈에 읽을 수 있는 길이로 둬요'],
        dont: ['너무 긴 내용을 접어서 화면 길이만 줄여 보이지 않아요'],
      },
    ],
    usage: [
      {
        id: 'advanced-settings',
        title: '설정의 고급 항목',
        note: '자주 안 쓰는 고급 설정을 접어 두어 기본 설정에 집중하게 해요',
      },
      {
        id: 'filter-groups',
        title: '필터 묶음',
        note: '조건이 많은 필터를 주제별로 나눠 필요한 것만 펼쳐 봐요',
      },
      {
        id: 'long-form-sections',
        title: '긴 폼의 구획',
        note: '입력할 것이 많은 폼을 구획으로 나눠 한 번에 하나씩 채우게 해요',
      },
      { id: 'faq', title: '자주 묻는 질문', note: '질문과 답을 짝지어 필요한 질문만 펼쳐 봐요' },
    ],
    cases: [
      {
        id: 'single-item',
        title: '항목이 하나뿐인 경우',
        note: '항목이 하나라도 접고 펼 수 있는 기능은 그대로 남아요',
      },
      { id: 'long-title', title: '제목이 긴 경우', note: '줄바꿈되어 다음 줄로 이어져요' },
      {
        id: 'long-content',
        title: '내용이 아주 긴 경우',
        note: '내용이 길어도 높이를 그대로 따라 늘어나요',
      },
      {
        id: 'all-expanded',
        title: '모두 펼친 경우',
        note: 'type이 multiple이면 여러 항목을 동시에 열어 둘 수 있어요',
      },
    ],
    verified: false,
  },
  {
    id: 'avatar',
    name: 'Avatar',
    aliases: ['프로필', '사진', 'profile', 'user', '유저'],
    category: 'data-display',
    status: 'stable',
    addedIn: 'v0.8.0',
    changedIn: 'v0.32.0',
    purpose: '사람이나 조직을 나타내요.',
    whenToUse: [
      '담당자, 작성자처럼 사람이나 조직을 나타낼 때 써요.',
    ],
    whenNotToUse: [
      '이름을 대신하지 않아요. 이름 곁에 함께 둬요.',
    ],
    accessibility: [
      '이미지가 없으면 이름의 첫 글자를 대체 글자로 보여요.',
      '여럿을 겹쳐 놓을 때는 개수를 글로 함께 보여요.',
    ],
    related: [
      { id: 'item', why: '목록 한 칸의 media' },
      { id: 'table', why: '담당자 칸' },
    ],
    anatomy: [
      {
        part: 'container',
        label: 'Container',
        note: 'rounded-full, overflow-hidden. 크기는 size에 따라 size-control-sm, size-control, size-control-lg',
      },
      {
        part: 'content',
        label: 'Content',
        note: '사진은 object-cover. 대체 글자는 bg-muted, text-muted-foreground, text-caption-1-regular',
      },
    ],
    properties: [
      {
        name: 'size',
        title: 'Size',
        description: '컨테이너의 지름을 정해요. 같은 줄에 놓이는 컨트롤끼리는 크기를 맞춰요.',
        display: 'row',
        options: [
          { value: 'sm', note: '표 행처럼 조밀한 자리' },
          { value: 'default', note: '기본. 목록, 카드' },
          { value: 'lg', note: '프로필 헤더처럼 단독으로 놓일 때' },
        ],
      },
      {
        name: 'state',
        title: 'State',
        description: '무엇이 안을 채우는지를 나타내요.',
        display: 'grid',
        options: [
          { value: 'image', note: '이미지를 성공적으로 불러온 경우' },
          { value: 'initials', note: '이미지가 없고 이름은 있는 경우. 이름의 첫 글자를 보여요' },
          { value: 'fallback', note: '이미지가 실패했고 이름도 없는 경우. 일반 사람 아이콘을 보여요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'initials-fallback',
        title: 'Initials as fallback',
        body: '이미지가 없으면 이름의 첫 글자를 써요. 빈 원만 남기면 그 자리에 누가 있어야 하는지 알 수 없어요.',
        do: ['이미지가 없으면 이름의 첫 글자를 대체 글자로 보여요'],
        dont: ['이미지도 이니셜도 없이 빈 원만 남기지 않아요'],
      },
      {
        id: 'not-a-name-substitute',
        title: 'Not a name substitute',
        body: 'Avatar가 이름을 대신하지 않아요. 얼굴이나 이니셜만으로는 누구인지 확신할 수 없어 이름 글자를 함께 둬요.',
        do: ['Avatar 옆에 이름을 글자로 함께 둬요'],
        dont: ['이름 없이 Avatar 하나만 두고 누구인지 짐작하게 하지 않아요'],
      },
      {
        id: 'stack-with-count',
        title: 'Stack with count',
        body: '여럿을 겹쳐 놓을 때 개수를 함께 보여요. 겹친 뒤로 몇 명이 더 있는지 알 수 없으면 목록의 전체 크기를 가늠할 수 없어요.',
        do: ['겹친 목록 끝에 남은 인원 수(+N)를 보여요'],
        dont: ['겹친 뒤에 몇 명이 더 있는지 알려 주지 않아요'],
      },
      {
        id: 'behavior',
        title: 'Behavior',
        body: '이미지가 불러와지면 사진이 안을 채우고, 이미지가 없거나 불러오는 동안에는 대체 글자가 대신해요. 이름이 있으면 이니셜(첫 글자), 이름조차 없으면 일반 사람 아이콘이에요.',
      },
    ],
    usage: [
      { id: 'user-list', title: '사용자 목록', note: '이름 앞에 sm 크기로 놓아요' },
      { id: 'comment', title: '댓글', note: '작성자를 이름과 함께 보여요' },
      { id: 'assignee', title: '담당자 표시', note: '표의 담당자 칸에서 이름 대신 짧게 보여요' },
      { id: 'stacked-list', title: '겹친 목록', note: '참여자가 많을 때 겹쳐 놓고 나머지는 개수로 보여요' },
    ],
    cases: [
      { id: 'image-failure', title: '이미지 실패', note: '실패하면 대체 글자로 자동 전환돼요' },
      { id: 'single-char-name', title: '이름이 한 글자', note: '그 한 글자를 그대로 이니셜로 써요' },
      { id: 'no-name', title: '이름이 없는 경우', note: '이니셜을 만들 수 없으므로 일반 사람 아이콘을 써요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '크기가 줄지 않고 옆 글자가 줄바꿈돼요' },
    ],
    verified: true,
  },
  {
    id: 'badge',
    name: 'Badge',
    aliases: ['라벨', '태그', '뱃지', 'tag', 'label', 'chip'],
    category: 'data-display',
    status: 'stable',
    addedIn: 'v0.8.0',
    changedIn: 'v0.32.0',
    purpose: '짧은 상태나 분류를 보여요. 누를 수 있는 동작에는 쓰지 않아요.',
    whenToUse: [
      '상태, 분류처럼 짧은 정보를 보일 때 써요.',
    ],
    whenNotToUse: [
      '누를 수 있는 동작에는 쓰지 않아요.',
      '한 글자만 담지 않아요.',
    ],
    accessibility: [
      '색만으로 뜻을 전하지 않고 글자를 함께 둬요. 누를 수 없으므로 hover를 넣지 않아요.',
    ],
    related: [
      { id: 'trend-badge', why: '증감률을 보일 때' },
    ],
    anatomy: [
      { part: 'container', label: 'Container', note: 'radius-sm, variant에 따른 배경, 글자색' },
      {
        part: 'dot',
        label: 'Dot',
        note: 'size-1.5, bg-current로 글자색을 그대로 물려받아요',
        optional: true,
      },
      { part: 'label', label: 'Label', note: 'text-caption-1-semibold' },
    ],
    properties: [
      {
        name: 'variant',
        title: 'Variant',
        description: '상태의 뜻을 정해요. Foundations의 Color Role이 정한 상태 색의 뜻을 그대로 따라요.',
        display: 'row',
        options: [
          { value: 'neutral', note: '뜻이 정해지지 않은 값이나 분류' },
          { value: 'info', note: '사용자의 행동과 무관한 사실. 점검 예정, 새 기능' },
          { value: 'success', note: '요청이 끝나고 더 할 일이 없음. 승인, 완료' },
          { value: 'warning', note: '그대로 두면 문제가 됨. 만료 임박, 한도 근접' },
          { value: 'destructive', note: '되돌릴 수 없거나 실패함. 정지, 오류' },
        ],
      },
      {
        name: 'layout',
        title: 'Layout',
        description: '점을 함께 둘지 정해요.',
        display: 'row',
        options: [
          { value: 'text', note: '기본' },
          { value: 'with-dot', note: '점으로 상태를 먼저 알려요. 표의 좁은 칸에 유용' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'color-alone',
        title: 'Color alone',
        body: '색만으로 뜻을 전하지 않아요. 라벨 문구가 뜻을 전하는 주된 수단이고 색은 그것을 강조할 뿐이에요.',
        do: ['라벨 문구로 상태를 명확히 적어요', '색과 문구를 함께 써요'],
        dont: ['문구 없이 색이 있는 점만으로 상태를 나타내지 않아요'],
      },
      {
        id: 'status-color',
        title: 'Status color',
        body: '한 제품 안에서 같은 뜻의 상태는 같은 색으로 써요. 운영자가 처리할 일이 남은 상태(검수 대기, 미해결, 보류)는 warning, 다른 쪽을 기다리며 흘러가는 상태(결제대기, 확인 중, 진행 중)는 info, 끝난 상태는 success, 실패는 destructive, 시작 전이거나 기록만 남는 상태(배치 전, 만료, 환불됨)는 neutral이에요. 화면마다 색을 따로 고르면 같은 미해결이 어느 화면에서는 붉고 어느 화면에서는 노래져요.',
        do: ['처리할 일이 남은 상태를 화면이 달라도 warning으로 둬요'],
        dont: ['한 화면은 미해결을 warning, 다른 화면은 오류 접수를 destructive로 둬 같은 처리 대기를 다른 색으로 보여요'],
      },
      {
        id: 'no-hover',
        title: 'No hover',
        body: 'Badge는 누를 수 있는 요소가 아니므로 hover 효과를 넣지 않아요. 커서나 hover 효과가 있으면 사용자가 누를 수 있다고 착각해요.',
        do: ['상태를 알리는 정보로만 써요', '동작이 필요하면 Button을 써요'],
        dont: ['hover 효과나 커서 모양을 더하지 않아요'],
      },
      {
        id: 'no-single-char',
        title: 'No single character',
        body: '한 글자만 담은 Badge는 만들지 않아요. 무엇을 뜻하는지 짐작해야 하고, 번역하면 폭이 달라져 정렬이 흔들려요.',
        do: ['짧더라도 뜻이 통하는 단어를 써요'],
        dont: ["'신'처럼 한 글자만 담지 않아요"],
      },
    ],
    usage: [
      { id: 'table-status-column', title: '표의 상태 열', note: '행마다 상태를 짧게 알려요' },
      { id: 'list-category', title: '목록 항목의 분류', note: '제목 옆에 붙여 분류를 보여요' },
      { id: 'count', title: '개수', note: '숫자만 담아 대기 중이거나 처리할 항목 수를 보여요' },
      { id: 'new-indicator', title: '새 항목 표시', note: '새로 추가된 항목 옆에 붙여요' },
    ],
    cases: [
      { id: 'long-label', title: '라벨이 긴 경우', note: '줄바꿈하지 않고 Badge가 늘어나요' },
      { id: 'many-in-row', title: '여럿이 나란한 경우', note: '간격을 두고 줄바꿈을 허용해요' },
      { id: 'no-value', title: '값이 없는 경우', note: 'Badge를 생략하고 자리를 비워요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '글자 크기를 줄이지 않고 줄바꿈으로 대응해요' },
    ],
    verified: true,
  },
  {
    id: 'card',
    name: 'Card',
    aliases: ['카드', '패널', 'panel', '박스'],
    category: 'data-display',
    status: 'stable',
    addedIn: 'v0.9.0',
    changedIn: 'v0.32.0',
    purpose: '관련된 내용을 하나의 틀로 묶어 보여요. 안쪽 구획은 Separator로 나눠요.',
    whenToUse: [
      '관련된 내용을 하나의 틀로 묶을 때 써요. 바탕 위 구획은 surface로 둬요.',
    ],
    whenNotToUse: [
      '카드를 카드 안에 넣지 않아요.',
      '카드 전체를 링크로 만들지 않아요.',
    ],
    accessibility: [
      '카드는 묶는 틀이라 스스로 역할을 갖지 않아요. 제목은 안에서 알맞은 제목 요소로 적어요.',
    ],
    related: [
      { id: 'separator', why: '안쪽 구획을 나눌 때' },
      { id: 'table', why: '표 묶음을 담을 때' },
      { id: 'metric-card', why: 'KPI 타일' },
    ],
    anatomy: [
      { part: 'container', label: 'Container', note: 'rounded-lg. variant에 따른 테두리, 면, 그림자' },
      {
        part: 'header',
        label: 'Header',
        note: 'grid. Action이 있으면 두 번째 열을 만들어 오른쪽 끝에 고정해요',
        optional: true,
      },
      { part: 'title', label: 'Title', note: 'text-heading-2-semibold' },
      {
        part: 'description',
        label: 'Description',
        note: 'text-muted-foreground text-body-2-regular',
        optional: true,
      },
      {
        part: 'action',
        label: 'Action',
        note: '헤더 오른쪽 끝. 제목이 길어져도 밀려나지 않아요',
        optional: true,
      },
      { part: 'content', label: 'Content', note: 'padding 축이 좌우 여백을 없애는 대상' },
      { part: 'footer', label: 'Footer', note: 'padding 값과 무관하게 자기 여백을 유지해요', optional: true },
    ],
    properties: [
      {
        name: 'variant',
        title: 'Variant',
        description: '구획을 테두리, 그림자, 면 가운데 무엇으로 가를지 정해요.',
        display: 'row',
        options: [
          {
            value: 'outlined',
            note: '기본. 흰 면 위(Dialog, Sheet, 다른 Card 안)에 놓이는 카드. 바탕과 색이 같아 테두리로 갈라요',
          },
          { value: 'elevated', note: '배경 위에 떠 있어야 하는 하나짜리 카드' },
          {
            value: 'surface',
            note: 'canvas 바탕(App Shell 본문) 위의 구획. 테두리와 그림자 없이 bg-card 면 하나로 갈라요',
          },
        ],
      },
      {
        name: 'padding',
        title: 'Padding',
        description: 'Content의 좌우 여백을 둘지 정해요.',
        display: 'row',
        options: [
          { value: 'default', note: '기본' },
          { value: 'none', note: '카드가 표를 통째로 담을 때. 표에는 자기 여백이 있어 카드 여백이 겹치면 두 겹이 돼요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'no-card-in-card',
        title: 'Nested cards',
        body: '카드를 카드 안에 넣지 않아요. 테두리가 겹치면 위계가 아니라 잡음이 돼요. 안쪽 구획은 Separator로 나눠요.',
        do: ['안쪽 구획은 Separator로 나눠요'],
        dont: ['카드 안에 또 다른 카드를 넣지 않아요'],
      },
      {
        id: 'no-whole-card-link',
        title: 'Whole-card links',
        body: '카드 전체를 링크로 만들지 않아요. 카드 안에 누를 수 있는 것이 둘 이상이면 어디를 눌러야 하는지 흐려져요. 제목만 링크로 둬요.',
        do: ['제목만 링크로 둬요'],
        dont: ['카드 전체를 하나의 링크로 감싸지 않아요'],
      },
      {
        id: 'no-padding-with-table',
        title: 'Tables in cards',
        body: '표를 담을 때는 여백을 없애요. padding을 none으로 두고 표의 여백을 써요.',
        do: ["표를 담을 때는 padding을 'none'으로 둬요"],
        dont: ['표와 카드 양쪽에 여백을 겹쳐 두지 않아요'],
      },
      {
        id: 'surface-on-canvas',
        title: 'Surface on canvas',
        body: '바탕 위 구획은 surface로 둬요. App Shell 본문의 바탕은 canvas예요. 그 위에 놓이는 필터 줄, 처리 띠, Metric Card는 테두리 없이 흰 면으로 띄워 갈라요. 흰 면 위(Dialog, Sheet, 다른 Card 안)에서는 surface가 바탕과 같은 색이 되어 사라지므로 outlined를 써요.',
        do: ['canvas 바탕 위 구획은 variant를 surface로 둬요', '흰 면 위에 놓이는 카드는 outlined로 둬요'],
        dont: ['canvas 바탕 위 구획에 테두리를 다시 두르지 않아요', '흰 면 위에 surface를 두지 않아요'],
      },
      {
        id: 'table-in-surface',
        title: 'Table groups',
        body: "표 묶음은 Card surface로 감싸요. 표를 바탕 위에 바로 두지 않아요. 표와 페이지 줄을 variant 'surface', padding 'none'인 Card 하나로 감싸 흰 구획 하나로 읽히게 해요. 표 그릇은 가로 스크롤 흐림을 쓰므로 면은 그릇이 아니라 바깥 Card에 칠해요.",
        do: ["표와 페이지 줄을 variant 'surface', padding 'none'인 Card 하나로 감싸요"],
        dont: ['표를 canvas 바탕 위에 바로 두지 않아요', '표 그릇에 직접 면 색을 칠하지 않아요'],
      },
    ],
    usage: [
      { id: 'dashboard-metric', title: '대시보드의 지표', note: '지표 하나를 카드 한 장에 담아요' },
      { id: 'detail-section', title: '상세 화면의 구획', note: '상세 화면을 여러 구획으로 나누고 구획마다 카드를 둬요' },
      { id: 'settings-group', title: '설정 묶음', note: '관련된 설정 항목을 하나의 카드로 묶어요' },
      { id: 'table-frame', title: '표를 담는 틀', note: 'padding을 none으로 두고 표의 여백을 그대로 써요' },
      {
        id: 'canvas-sections',
        title: 'App Shell 본문의 구획',
        note: 'canvas 바탕 위에 필터 줄과 표 묶음을 surface 카드로 얹어요. 선 없이 면의 밝기로 갈려요',
      },
    ],
    cases: [
      { id: 'title-only', title: '제목만 있고 내용이 없는 경우', note: '내용 없이 제목만 있어도 카드 구조는 그대로 유지돼요' },
      { id: 'long-content', title: '내용이 아주 긴 경우', note: '내용이 길어지면 카드 높이가 함께 늘어나요' },
      {
        id: 'uneven-height',
        title: '카드가 나란히 놓여 높이가 다른 경우',
        note: 'Card 자신은 높이를 맞추지 않아요. 나란히 두는 화면의 grid나 flex가 높이를 맞춰요',
      },
      {
        id: 'narrow-screen',
        title: '좁은 화면',
        note: '폭이 좁아져도 Header의 두 번째 열은 줄지 않아 Action이 자리를 지켜요',
      },
    ],
    verified: false,
  },
  {
    id: 'code-block',
    name: 'Code Block',
    aliases: ['코드 블록', '코드블록', '코드', 'code', 'codeblock', 'snippet', '스니펫', 'pre', '명령어', '복사'],
    category: 'data-display',
    status: 'review',
    addedIn: 'v0.32.0',
    changedIn: 'v0.32.0',
    purpose: '명령, 코드, 설정값처럼 그대로 복사해 가는 글을 등폭 글꼴로 보이고, 늘 보이는 복사 버튼을 붙여요.',
    whenToUse: [
      '명령, 코드, 설정값처럼 그대로 복사해 가는 글을 보일 때 써요.',
    ],
    whenNotToUse: [
      '복사해 갈 글이 아니면 쓰지 않아요.',
      '명령 여럿을 한 상자에 넣지 않아요.',
    ],
    accessibility: [
      '복사 버튼은 늘 보이고 aria-label로 무엇을 복사하는지 알려요. 복사 결과는 화면에 감춘 문구로 알려요.',
    ],
    related: [
      { id: 'steps', why: '설치 안내처럼 단계마다 명령을 둘 때' },
    ],
    anatomy: [
      { part: 'container', label: 'Container', note: 'bg-surface-raised, 테두리, rounded-lg' },
      {
        part: 'title',
        label: 'Title',
        note: 'text-caption-1-regular text-muted-foreground. 있으면 머리 줄이 생기고 아래에 border-b가 그어져요',
        optional: true,
      },
      { part: 'code', label: 'Code', note: 'font-mono text-body-3-regular, 좌우 여백 px-4, 위아래 py-3' },
      { part: 'copy', label: 'Copy Button', note: "Button ghost, size sm. 아이콘과 '복사' 글자가 늘 보여요" },
    ],
    properties: [
      {
        name: 'header',
        title: 'Header',
        description: '머리 줄을 둘지 정해요. title을 주면 머리 줄이 생기고 복사 버튼이 그 줄로 올라가요.',
        display: 'row',
        options: [
          { value: 'none', note: '기본. 한 줄 명령처럼 무엇인지 앞 문장이 이미 말해 주는 코드' },
          { value: 'title', note: '파일 이름이나 언어처럼 코드만 보고는 알 수 없는 것을 알려야 할 때' },
        ],
      },
      {
        name: 'wrap',
        title: 'Wrap',
        description: '상자보다 긴 줄을 어떻게 보일지 정해요.',
        display: 'row',
        options: [
          { value: 'scroll', note: '기본. 줄을 바꾸지 않고 상자 안에서 가로로 굴려요. 복사해 간 모양과 화면의 모양이 같아요' },
          { value: 'wrap', note: '키나 주소처럼 한 덩어리 값을 한눈에 다 보여야 할 때. 공백에서 꺾고, 공백 없는 긴 값은 아무 자리에서 끊어요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'copy-only',
        title: 'Copyable text only',
        body: '복사해 갈 글만 담아요. Code Block 안의 글은 버튼 한 번에 통째로 복사돼요. 설명이나 주석을 함께 넣으면 붙여 넣은 쪽에서 지워야 해요. 무엇을 하는 코드인지는 상자 앞 문장이나 title로 알려요.',
        do: ['설명은 상자 앞 문장에 써요', '파일 이름은 title로 알려요'],
        dont: ['명령 앞에 설명 문장을 함께 넣지 않아요'],
      },
      {
        id: 'one-command',
        title: 'One command per block',
        body: '명령은 상자 하나에 하나씩 둬요. 명령 여러 개를 한 상자에 넣으면 한 번에 복사되어 앞 명령이 끝나기 전에 다음 명령이 실행돼요. 차례가 있는 명령은 상자를 나누고 Steps로 차례를 매겨요.',
        do: ['차례가 있는 명령은 상자를 나눠요'],
        dont: ['명령 여러 개를 한 상자에 이어 붙이지 않아요'],
      },
      {
        id: 'keep-lines',
        title: 'Line breaks',
        body: '코드는 줄을 바꾸지 않아요. 코드가 화면에서 꺾이면 줄이 어디서 끝나는지 알 수 없어요. 코드와 명령은 기본인 scroll로 두고, wrap은 한 덩어리 값을 다 보여야 할 때만 써요.',
        do: ['코드와 명령은 scroll로 둬요'],
        dont: ['여러 줄 코드에 wrap을 켜지 않아요'],
      },
    ],
    usage: [
      { id: 'install-command', title: '설치 명령', note: '머리 줄 없이 한 줄로 둬요. 무엇을 설치하는지는 앞 문장이 말해요' },
      { id: 'webhook-url', title: '연동 설정의 주소', note: '받는 쪽에 붙여 넣을 웹훅 주소는 wrap으로 한눈에 다 보여요' },
      { id: 'config-snippet', title: '설정 예시', note: '여러 줄 코드에는 title로 파일 이름을 알려요' },
    ],
    cases: [
      { id: 'long-line', title: '상자보다 긴 한 줄', note: '상자 안에서 가로로 굴러요. 복사 버튼은 오른쪽 자리를 지켜요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '코드 칸만 줄고 복사 버튼 폭은 그대로예요' },
    ],
    code: {
      import: "import { CodeBlock } from '@/components/ui/code-block'",
      usage: '<CodeBlock code="npm run dev" />',
      props: [
        { name: 'code', type: 'string', description: '보이고 그대로 복사되는 글이에요. 여러 줄이면 줄바꿈 문자로 이어요.' },
        { name: 'title', type: 'string', description: '머리 줄에 보일 이름이에요. 없으면 머리 줄 없이 복사 버튼이 코드 오른쪽에 서요.' },
        { name: 'wrap', type: 'boolean', default: 'false', description: '켜면 상자보다 긴 줄을 꺾어요. 끄면 가로로 굴려요.' },
        {
          name: 'copyLabel',
          type: 'string',
          description: "복사 버튼의 접근성 이름이에요. 없으면 title이 있을 때 '{title} 복사', 없을 때 '코드 복사'예요.",
        },
        { name: 'className', type: 'string', description: '바깥 상자에 더할 클래스예요. 폭과 바깥 여백만 바꿔요.' },
        {
          name: '...props',
          type: "React.ComponentProps<'div'>",
          description: '바깥 상자 div가 받는 속성을 그대로 받아요. children은 받지 않고 code로만 글을 넣어요.',
        },
      ],
    },
    verified: false,
  },
  {
    id: 'collapsible',
    name: 'Collapsible',
    aliases: ['접기', '펼치기', '더 보기', 'collapse', 'expander', '접이식'],
    category: 'data-display',
    status: 'stable',
    addedIn: 'v0.12.0',
    changedIn: 'v0.32.0',
    purpose:
      '접히는 자리 하나를 감싸요. Accordion과 달리 트리거를 헤딩으로 감싸지 않아, 카드 안이든 표 행 안이든 제목 층위를 새로 만들지 않고 놓을 수 있어요.',
    whenToUse: [
      '카드나 표 행 안처럼 제목 층위를 새로 만들지 않고 한 자리를 접을 때 써요.',
    ],
    whenNotToUse: [
      '여러 항목을 펼쳐 보이면 Accordion을 써요.',
      '표 행 전체를 트리거로 만들지 않아요.',
    ],
    accessibility: [
      '트리거는 aria-expanded로 펼침을 알려요. 접힌 채로 무엇이 있는지 트리거 글로 알려요.',
    ],
    related: [
      { id: 'accordion', why: '여러 항목을 펼칠 때' },
    ],
    anatomy: [
      { part: 'trigger', label: 'Trigger', note: '버튼 하나. h로 감싸지 않아요' },
      {
        part: 'indicator',
        label: 'Indicator',
        note: 'ChevronDown. 열림 여부를 회전으로 보여요. Trigger 안에서 그려져요',
      },
      {
        part: 'content',
        label: 'Content',
        note: '열렸을 때 보이는 내용. --radix-collapsible-content-height로 높이를 여닫아요',
      },
    ],
    properties: [
      {
        name: 'state',
        title: 'State',
        description: '접혀 있는지와 상호작용을 나타내요.',
        display: 'grid',
        options: [
          { value: 'collapsed', note: '기본. 접힌 상태' },
          { value: 'expanded', note: '펼쳐진 상태. defaultOpen으로 보여요' },
          { value: 'focus', note: '키보드 포커스. 항상 보여야 해요' },
          { value: 'disabled', note: '열고 닫을 수 없음' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'distinguish-from-accordion',
        title: 'Collapsible vs Accordion',
        body: 'Accordion과 구별해요. 접히는 자리가 하나면 Collapsible, 여럿을 늘어놓고 그중에서 고르면 Accordion이에요.',
        do: ['접히는 자리가 하나뿐이면 Collapsible을 써요', '여럿을 늘어놓고 그중 하나를 고르게 하면 Accordion을 써요'],
        dont: ['접히는 자리 하나에 Accordion을 써서 있지도 않은 제목을 만들지 않아요'],
      },
      {
        id: 'announce-hidden-content',
        title: 'Hidden content hint',
        body: "접힌 채로 무엇이 있는지 알려요. '더 보기'만으로는 무엇이 더 있는지 알 수 없어요. '조건 3개 더'처럼 안에 든 것을 말해요.",
        do: ["Trigger 라벨에 안에 든 것을 구체적으로 적어요 (예: '조건 3개 더')"],
        dont: ["'더 보기'처럼 안에 무엇이 있는지 알 수 없는 라벨만 쓰지 않아요"],
      },
      {
        id: 'dont-hide-important-content',
        title: 'Important content',
        body: '중요한 내용을 접어 두지 않아요. 접힌 것은 없는 것과 같아요. 반드시 봐야 하는 내용은 펼쳐 둬요.',
        do: ['반드시 봐야 하는 내용은 Collapsible 밖에 두거나 펼친 채로 둬요'],
        dont: ['중요한 안내를 접힌 Content 안에 숨겨 두지 않아요'],
      },
      {
        id: 'dont-make-whole-row-trigger',
        title: 'Row triggers',
        body: '표 행 전체를 트리거로 만들지 않아요. 행 안에 링크나 버튼이 함께 있으면 어디를 눌러야 펴지는지 알 수 없어요. 펴는 자리를 따로 둬요.',
        do: ['표 행에서는 펴는 자리를 따로 둬요'],
        dont: ['행 안에 다른 링크나 버튼이 있는데 행 전체를 트리거로 만들지 않아요'],
      },
    ],
    usage: [
      { id: 'advanced-search', title: '고급 검색 조건', note: '자주 안 쓰는 검색 조건을 접어 두어 기본 조건에 집중하게 해요' },
      { id: 'card-detail', title: '카드 안의 부가 정보', note: '카드의 핵심 정보 아래에 부가 정보를 접어 둬요' },
      { id: 'long-log', title: '긴 로그 한 덩이', note: '길게 이어지는 로그를 접어 두고 필요할 때만 펼쳐요' },
      { id: 'table-row-detail', title: '표 행의 하위 내용', note: '행마다 딸린 하위 내용을 접어 두고 필요한 행만 펼쳐요' },
    ],
    cases: [
      { id: 'long-content', title: '내용이 아주 긴 경우', note: '내용이 길어도 높이를 그대로 따라 늘어나요' },
      { id: 'start-collapsed', title: '접힌 채로 시작하는 경우', note: 'defaultOpen을 주지 않으면 접힌 채로 시작해요' },
      { id: 'form-inside', title: '안에 폼이 있는 경우', note: '접혀 있는 동안 안의 입력은 접근성 트리에서도 함께 빠져요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '폭이 좁아져도 Trigger와 Content는 그대로 줄어들어요' },
    ],
    verified: false,
  },
  {
    id: 'data-table',
    name: 'Data Table',
    aliases: ['데이터 테이블', '데이터 표', '정렬 가능한 표', '체크박스 표', 'sortable table', 'selectable table'],
    category: 'data-display',
    status: 'stable',
    addedIn: 'v0.13.0',
    changedIn: 'v0.32.0',
    purpose:
      '여러 행을 훑어보고 골라 한꺼번에 다루는 어드민 표예요. 정렬, 페이지 나눔, 선택을 한 벌로 갖춰 목록 화면마다 그 셋을 다시 짜지 않게 해요. 세 상태 모두 비제어가 기본이고, 이름이 같은 prop을 주면 그때부터 부모가 쥐어요.',
    whenToUse: [
      '여러 행을 훑고 골라 한꺼번에 다루는 목록 화면에 써요. 정렬, 페이지 나눔, 선택을 한 벌로 갖췄어요.',
    ],
    whenNotToUse: [
      '정렬과 선택 없이 보이기만 하면 Table을 써요.',
    ],
    accessibility: [
      '표마다 다른 label을 줘 영역 이름(role="region")으로 읽혀요.',
      '정렬 방향은 aria-sort로, 불러오는 중은 role="status"로 알려요.',
    ],
    related: [
      { id: 'table', why: '보이기만 할 때' },
      { id: 'pagination', why: '바닥 줄의 쪽 이동' },
      { id: 'checkbox', why: '행 선택' },
      { id: 'card', why: '표 묶음을 감싸는 surface' },
    ],
    anatomy: [
      {
        part: 'toolbar',
        label: 'Toolbar',
        note: 'toolbar prop이 있고 선택된 행이 하나 이상일 때만 나타나요. 선택 개수와 선택을 비우는 함수를 건네받아 대량 작업 버튼을 조립하는 자리예요',
        optional: true,
      },
      {
        part: 'select-all-cell',
        label: 'Select-all cell',
        note: '머리 행 첫 칸의 Checkbox. 이름은 "이 페이지 전부 선택"',
        optional: true,
      },
      {
        part: 'sortable-header',
        label: 'Sortable header',
        note: 'sortValue를 준 열의 머리 전체가 button. 숫자 열의 머리는 오른쪽 정렬',
      },
      {
        part: 'sort-indicator',
        label: 'Sort indicator',
        note: '머리 끝의 ChevronUp(12px, aria-hidden). 내림차순이면 180도 회전',
      },
      {
        part: 'row',
        label: 'Row',
        note: '데이터 한 줄. 선택된 행은 Table의 selected 상태를 그대로 물려받아 bg-accent로 칠해져요',
      },
      {
        part: 'select-cell',
        label: 'Select cell',
        note: '행마다의 첫 칸 Checkbox. 이름은 첫 열의 글자와 숨긴 "행 선택" 문구',
        optional: true,
      },
      {
        part: 'footer',
        label: 'Footer',
        note: 'Pagination을 담는 자리. 건수는 천 단위 쉼표, 불러오는 중에는 h-control-sm만큼 자리만 둬요',
      },
    ],
    properties: [
      {
        name: 'density',
        title: 'Density',
        description: 'Table의 density를 그대로 물려받아요. 여기서 새로 정하지 않아요.',
        display: 'row',
        options: [
          { value: 'compact', note: '행이 많은 목록, 로그' },
          { value: 'default', note: '기본' },
        ],
      },
      {
        name: 'selection',
        title: 'Selection',
        description: '행마다 Checkbox를 두어 고를 수 있게 할지 정해요. selectable prop 하나가 이 축을 결정해요.',
        display: 'row',
        options: [
          { value: 'none', note: '기본. 선택 칸이 없어요' },
          {
            value: 'multiple',
            note: '선택 칸이 생겨요. 머리의 Checkbox는 이 페이지 전부를 뜻하고, 선택 자체는 getRowId로 매겨 두어 페이지를 넘어가도 남아요',
          },
        ],
      },
      {
        name: 'state',
        title: 'State',
        description:
          '표 전체가 무엇을 보이는지 정해요. Table의 state(행 하나의 상호작용 상태)와는 다른 축이에요. DataTable은 표 전체를 그리므로 불러오는 중, 빈 목록이 한 축의 값으로 나란히 놓여요.',
        display: 'grid',
        options: [
          { value: 'default' },
          { value: 'loading', note: '행 자리에 Skeleton을 두고, 화면에 보이지 않는 문구로 불러오는 중임을 소리로도 알려요' },
          { value: 'empty', note: '머리는 남기고 몸에 EmptyState를 둬요. rows가 비어 있으면 state를 따로 주지 않아도 같은 화면이 돼요' },
          {
            value: 'error',
            note: '머리는 남기고 몸에 EmptyState error로 오류를 알려요. onRetry를 주면 다시 시도 버튼이 생기고, 페이지 줄은 두지 않아요',
          },
        ],
      },
    ],
    guidelines: [
      {
        id: 'wrap-in-surface-card',
        title: 'Surface card',
        body: "Card surface로 감싸요. 목록 화면에서는 Data Table을 variant 'surface', padding 'none'인 Card 하나로 감싸요. 그 안에서 표는 구획 끝까지 닿고 위 여백이 없어요. toolbar와 페이지 줄만 표 칸과 같은 좌우 여백을 갖고, 페이지 줄 아래에 여백이 남아요.",
        do: ["Data Table을 variant 'surface', padding 'none'인 Card 하나로 감싸요"],
        dont: ['Data Table을 canvas 바탕 위에 바로 두지 않아요', '페이지 줄 여백을 화면 코드에서 따로 주지 않아요'],
      },
      {
        id: 'label-names-the-region',
        title: 'Table label',
        body: '표마다 다른 이름을 줘요. label은 필수 prop이에요. 가로로 구르는 그릇이 role="region"이라 이름이 있어야 하는데, 그 표에 무엇이 들었는지는 부르는 쪽만 알아요. 기본값을 두지 않은 것도 그래서예요. 한 화면의 표 둘이 같은 이름의 랜드마크가 되면 이름을 요구한 목적이 오류 하나 없이 사라져요.',
        do: ['"주문 내역"처럼 그 표가 무엇을 담는지, 같은 화면의 다른 표와 갈리는 이름을 줘요'],
        dont: ["'표'나 '목록'처럼 어느 표에나 맞는 이름을 여러 표에 돌려쓰지 않아요"],
      },
      {
        id: 'header-checkbox-means-this-page',
        title: 'Header checkbox',
        body: '머리 Checkbox는 이 페이지만 뜻해요. 머리의 Checkbox는 지금 페이지의 행만 선택하거나 해제해요. pageSelectionState가 지금 페이지의 id만 보기 때문이에요. 다른 페이지에서 고른 것은 건드리지 않아요. 선택한 개수는 selected 전체 집합의 크기이므로 페이지를 넘어가도 남아요.',
        do: ['선택 개수는 toolbar나 그 옆에서 전체 기준으로 보여줘요'],
        dont: ["머리 Checkbox를 눌러 '전체 선택'이 된다고 문구를 달지 않아요. 이 페이지만이에요"],
      },
      {
        id: 'sort-resets-to-first-page',
        title: 'Sort and page',
        body: '정렬을 바꾸면 페이지도 1로 돌아가요. 3페이지에서 정렬 머리를 누르면 페이지가 1로 돌아가요. 페이지에 머물면 방금 고른 기준의 맨 위가 아니라 이전 목록의 중간이 보여요.',
        do: ['제어 모드에서는 onSortChange와 함께 오는 onPageChange(1)을 그대로 받아 표시 페이지를 따라가요'],
        dont: ['정렬만 제어하고 페이지는 그대로 두어, 정렬 기준이 바뀌었는데 화면은 이전 페이지에 머물게 두지 않아요'],
      },
      {
        id: 'missing-value-sorts-last',
        title: 'Missing values in sort',
        body: '값이 없는 칸은 정렬 방향과 무관하게 끝으로 가요. sortValue가 null이나 undefined를 돌려준 행은 오름차순이든 내림차순이든 항상 끝에 놓여요. 없는 값은 작은 값이 아니라 값이 아니기 때문이에요.',
        do: ['셀에 보일 값이 없으면, 로 밝혀 정렬에서 끝에 몰리는 이유를 짐작할 수 있게 해요'],
        dont: ['정렬 결과에서 빈 값을 맨 앞으로 보내려고 sortValue를 0이나 빈 문자열로 채우지 않아요'],
      },
      {
        id: 'sticky-select-cell-pins-with-columns',
        title: 'Sticky selection column',
        body: '선택 칸은 sticky 열과 함께 고정돼요. selectable을 켜고 열 하나에 sticky를 주면 선택 칸도 함께 left-0에 고정되고, sticky 열은 그만큼(--spacing-control-lg) 오른쪽으로 밀려요. sticky 열이 하나도 없으면 선택 칸도 고정되지 않아요. 그러면 가로로 구르는 즉시 선택 칸이 화면 왼쪽 밖으로 밀려나 Checkbox에 손이 닿지 않고, 왼쪽 끝까지 되굴러야만 다시 닿아요.',
        do: ['가로로 구르는 넓은 표에 selectable을 켤 때는 첫 열에도 sticky를 줘요. 선택 칸은 DataTable이 함께 고정해요'],
        dont: ['넓은 표에 selectable만 켜고 sticky 열을 하나도 두지 않아요. 선택 칸이 왼쪽 밖으로 밀려나 손이 닿지 않아요'],
      },
      {
        id: 'pin-action-column-end',
        title: 'Pinned action column',
        body: "행마다 쓰는 버튼이 든 마지막 열은 sticky를 'end'로 주어 오른쪽에 고정해요. 열이 많은 표에서는 관리 열이 가로 스크롤 끝에 놓여, 행마다 할 일을 찾으려면 먼저 표를 옆으로 밀어야 해요. 고정한 열은 스크롤 위치와 무관하게 늘 보이고, 그 뒤로 가려진 열이 있으면 왼쪽 가장자리에 그림자가 생겨요. 오른쪽 고정은 마지막 열 하나에만 써요.",
        do: ["관리 버튼이나 행 Menu가 든 마지막 열에 sticky: 'end'를 줘요"],
        dont: ['열이 많은 표에서 관리 열을 가로 스크롤 끝에 그대로 두지 않아요. 처음 화면에서 행 작업 버튼이 보이지 않아요'],
      },
      {
        id: 'loading-is-announced',
        title: 'Loading announcement',
        body: '불러오는 중임을 소리로도 알려요. Skeleton은 스스로 aria-hidden이라 접근성 트리에 아무것도 남기지 않아요. DataTable은 role="status"의 sr-only 문구로 "불러오는 중입니다"를 함께 전해요.',
        do: ['state를 loading으로 둘 때는 이 문구가 그대로 나가게 두고 따로 감추지 않아요'],
        dont: ['Skeleton만 두고 불러오는 중이라는 사실을 어디에도 소리로 남기지 않은 채 두지 않아요'],
      },
      {
        id: 'behavior',
        title: 'Behavior',
        body: '머리 Checkbox는 지금 페이지의 행만 선택하거나 해제하고, 다른 페이지에서 고른 것은 건드리지 않아요. 지금 페이지에 행이 없으면 disabled돼요. 정렬 머리를 누르면 정렬 없음, 오름차순, 내림차순, 정렬 없음 순으로 돌아요. 정렬 기준을 바꾸면 페이지도 1로 돌아가요. button은 흐름 안에 있어 머리 글자가 열 폭을 잡아요. 정렬되지 않은 열에서도 방향 아이콘 자리는 남고 opacity만 0이 돼요. 누를 때마다 머리 너비가 바뀌어 표가 튀는 것을 막아요. 행 Checkbox의 이름은 첫 열의 글자에 숨긴 "행 선택" 문구를 이어 지어요. 첫 열이 Avatar나 아이콘처럼 글자가 없는 표에서도 이름 없는 컨트롤이 되지 않아요. 바닥 줄은 전체 건수와 페이지당 건수, 처음, 이전, 쪽 번호, 다음, 마지막 버튼을 보여요. unit으로 건수의 단위를 바꿔요. 불러오는 중에는 내용을 비우고 자리만 예약해요. 불러오지 못했을 때와 빈 결과일 때는 두지 않고, 쪽이 하나뿐이면 건수만 두고 쪽 버튼은 두지 않아요(Pagination의 Hide when single page). 고정 열 뒤로 가려진 열이 있을 때만 고정 열의 안쪽 가장자리에 그림자(--shadow-sticky-edge)가 생겨요. 오른쪽 고정 열은 오른쪽에 아직 안 보이는 열이 있을 때, 왼쪽 고정 열은 왼쪽으로 밀려 나간 열이 있을 때 보이고, 그 끝까지 구르면 사라져요. 고정 열이 있는 쪽은 표 가장자리를 옅게 지우지 않고 그림자에만 맡겨요. 고정 열이 없는 쪽은 지금처럼 가장자리를 옅게 지워요.',
      },
      {
        id: 'column-patterns',
        title: 'Column patterns',
        body: '사람을 늘어놓는 표는 이름 옆에 Avatar, 상태 칸에 Badge를 써요. 이름 열에 sortValue를 주면 가나다순으로 정렬할 수 있어요. 금액을 담는 표는 금액 열을 numeric으로 오른쪽 정렬하고, 상태는 Badge로 보여요. 두 모양의 예시는 Table 문서의 사용자 목록과 주문 내역에 있어요.',
        do: ['금액, 건수처럼 자릿수를 견주는 열은 numeric으로 오른쪽 정렬해요', '상태는 Badge로 글자와 색을 함께 보여요'],
        dont: ['금액 열을 왼쪽 정렬해 자릿수가 흩어지게 두지 않아요', '상태를 글자 색만으로 가르지 않아요'],
      },
    ],
    usage: [
      { id: 'log', title: '로그', note: '시간순으로 쌓이는 단순한 표. perPage를 크게 두어 스크롤보다 페이지 이동을 줄여요' },
      {
        id: 'bulk-selection',
        title: '선택과 대량 작업',
        note: 'selectable을 켜고, toolbar에 선택한 개수에 따라 나타날 대량 작업 버튼을 줘요',
      },
    ],
    cases: [
      {
        id: 'empty-list',
        title: '빈 목록',
        note: '머리는 남기고 몸에 EmptyState를 둬요. rows가 비어 있으면 state를 따로 주지 않아도 이 화면이 돼요',
      },
      {
        id: 'no-filter-results',
        title: '필터 결과 없음',
        note: 'emptyContent로 기본 문구 대신 조건을 지우는 안내와 버튼을 넣을 수 있어요',
      },
      {
        id: 'loading',
        title: '불러오는 중',
        note: '행 자리에 Skeleton을 최대 다섯 줄 두고, 화면에 보이지 않는 문구로 불러오는 중임을 함께 알려요',
      },
      {
        id: 'load-error',
        title: '불러오지 못함',
        note: "state를 error로 두면 표 자리에 오류 안내가 서고, onRetry를 주면 '다시 시도' 버튼이 그 콜백을 불러요. 문구를 바꾸려면 errorContent를 줘요",
      },
      {
        id: 'wide-empty-and-error',
        title: '열이 많은 표의 빈 결과와 오류',
        note: '가로로 구르는 표에서도 안내는 표 전체 폭이 아니라 보이는 영역의 가운데에 놓여요. 맨 오른쪽까지 굴려도 잘리지 않아요',
      },
      {
        id: 'many-rows',
        title: '천 행이 넘는 목록',
        note: "페이지 문구의 숫자에 천 단위 쉼표가 들어가고, unit으로 '건' 대신 다른 단위를 써요. 처음과 마지막 버튼으로 끝 쪽에 바로 가요",
      },
      {
        id: 'narrow-numeric-header',
        title: '좁은 숫자 열의 머리',
        note: '값보다 머리 글자가 긴 숫자 열도 머리 글자가 열 폭을 잡아 겹치지 않아요. 빈 결과에서도 같아요. 숫자 열의 머리는 값과 같이 오른쪽에 붙어요',
      },
      {
        id: 'selection-across-pages',
        title: '선택 상태에서 페이지 이동',
        note: '선택은 getRowId로 매겨 두므로 페이지를 옮겨도 선택한 개수가 그대로 남아요',
      },
      {
        id: 'missing-value',
        title: '값이 없는 칸',
        note: ', 로 밝히는 것은 cell을 쓰는 쪽의 몫이에요. sortValue가 없는 값을 돌려주면 정렬 방향과 무관하게 그 행은 끝으로 가요',
      },
      {
        id: 'narrow-screen',
        title: '좁은 화면',
        note: '표가 가로로 구르고, sticky를 켠 열은 고정된 채 남아요. selectable까지 함께 켜면 선택 칸도 왼쪽에 고정되어 스크롤해도 손이 닿아요',
      },
      {
        id: 'pinned-action-column',
        title: '관리 열 오른쪽 고정',
        note: "마지막 관리 열에 sticky: 'end'를 주면 오른쪽에 남아요. 가려진 열이 있는 동안만 고정 열 가장자리에 그림자가 생겨요",
      },
    ],
    verified: false,
  },
  {
    id: 'description-list',
    name: 'Description List',
    aliases: ['정의 목록', '키값', '상세 정보', 'dl', 'definition list', '속성 목록'],
    category: 'data-display',
    status: 'stable',
    addedIn: 'v0.9.0',
    changedIn: 'v0.32.0',
    purpose:
      '라벨과 값의 쌍을 나열해 상세 정보를 보여요. <dl>, <dt>, <dd>를 써 키와 값이라는 뜻을 마크업에 그대로 담아요.',
    whenToUse: [
      '상세 화면에서 라벨과 값의 쌍을 늘어놓을 때 써요.',
    ],
    whenNotToUse: [
      '값이 없는 자리를 비워 두지 않아요.',
    ],
    accessibility: [
      'dl, dt, dd로 키와 값이라는 뜻을 마크업에 그대로 담아요.',
    ],
    related: [
      { id: 'table', why: '여러 행을 같은 열로 견줄 때' },
    ],
    anatomy: [
      {
        part: 'container',
        label: 'Container',
        note: '<dl>. columns가 격자의 열 수를 정해요',
      },
      {
        part: 'item',
        label: 'Item',
        note: '<dt>와 <dd>를 감싸는 <div>. 격자에서 한 칸을 차지하는 단위',
      },
      {
        part: 'term',
        label: 'Term',
        note: '<dt>. layout이 horizontal이면 왼쪽 고정 폭을 가져요',
      },
      { part: 'detail', label: 'Detail', note: '<dd>' },
    ],
    properties: [
      {
        name: 'layout',
        title: 'Layout',
        description: '라벨을 위에 두고 값을 아래에 둘지, 라벨을 왼쪽 고정 폭에 두고 값을 오른쪽에 둘지 정해요.',
        display: 'row',
        options: [
          { value: 'stacked', note: '라벨이 위, 값이 아래. 값이 길거나 폭이 좁을 때 써요' },
          { value: 'horizontal', note: '라벨이 왼쪽 고정 폭, 값이 오른쪽. 값이 짧을 때 훑어보기 좋아요' },
        ],
      },
      {
        name: 'columns',
        title: 'Columns',
        description: '한 줄에 항목을 몇 개 늘어놓을지 정해요.',
        display: 'row',
        options: [{ value: 'one' }, { value: 'two' }, { value: 'three' }],
      },
    ],
    guidelines: [
      {
        id: 'short-labels',
        title: 'Short labels',
        body: '라벨을 짧게 적어요. 라벨이 값보다 길면 훑어보는 눈이 값을 찾지 못해요.',
        do: ['라벨을 한두 단어로 짧게 적어요'],
        dont: ['라벨이 값보다 길어지도록 풀어 쓰지 않아요'],
      },
      {
        id: 'no-empty-value',
        title: 'Empty values',
        body: "값이 없으면 자리를 비우지 않아요. 항목을 지우거나 '—'를 넣어요. 빈칸은 불러오는 중인지 값이 없는 것인지 알려주지 않아요.",
        do: ["값이 없으면 항목을 지우거나 '—'를 넣어요"],
        dont: ['값이 없다고 빈 dd를 그대로 두지 않아요'],
      },
      {
        id: 'meaningful-order',
        title: 'Item order',
        body: '순서에 뜻을 담아요. 자주 보는 것을 위에 둬요. 데이터베이스의 열 순서를 그대로 옮기지 않아요.',
        do: ['자주 확인하는 항목을 위에 둬요'],
        dont: ['데이터베이스의 열 순서를 그대로 옮기지 않아요'],
      },
    ],
    usage: [
      { id: 'detail-basic-info', title: '상세 화면의 기본 정보', note: '상세 화면 상단에서 핵심 값을 나열해요' },
      { id: 'dialog-confirmation', title: 'Dialog 안의 확인 정보', note: '실행하기 전에 확인할 값을 나열해요' },
      { id: 'card-summary', title: '카드 안 요약', note: 'Card 안에서 관련 값을 간추려 보여요' },
      { id: 'table-expanded-row', title: '표의 펼친 행', note: '표의 한 행을 펼쳤을 때 나머지 값을 보여요' },
    ],
    cases: [
      { id: 'very-long-value', title: '값이 아주 긴 경우', note: '긴 값은 줄바꿈되어 다음 줄로 이어져요' },
      { id: 'no-value', title: '값이 없는 경우', note: "값이 없으면 호출하는 쪽이 '—'를 넣어요" },
      { id: 'badge-value', title: '값이 Badge인 경우', note: 'dd 안에 Badge를 그대로 놓아요' },
      {
        id: 'narrow-screen',
        title: '좁은 화면',
        note: 'layout이 horizontal이고 columns가 three이면 한 칸이 좁아져 라벨 자리가 부족해져요',
      },
    ],
    verified: false,
  },
  {
    id: 'item',
    name: 'Item',
    aliases: ['아이템', '목록 행', '리스트 아이템', 'list item', 'row'],
    category: 'data-display',
    status: 'stable',
    addedIn: 'v0.24.0',
    changedIn: 'v0.32.0',
    purpose:
      'media, title, description, actions 조합이 행마다 달라지는 목록 한 칸을 만들어요. 열이 고정된 데이터는 Table을, 폼 입력을 보여야 하면 Field를 대신 써요.',
    whenToUse: [
      'media, title, description, actions 조합이 행마다 달라지는 목록 한 칸에 써요.',
    ],
    whenNotToUse: [
      '열이 고정된 데이터는 Table을, 폼 입력을 보이면 Field를 써요.',
    ],
    accessibility: [
      'ItemGroup은 role="list"예요. 눌러도 반응 없는 행은 hover를 꺼요.',
    ],
    related: [
      { id: 'table', why: '열이 고정된 데이터' },
      { id: 'field', why: '폼 입력' },
      { id: 'separator', why: '항목 사이 구분선' },
    ],
    anatomy: [
      {
        part: 'container',
        label: 'Container',
        note: 'variant가 배경, 테두리를, size가 안쪽 여백과 항목 사이 간격을 정해요. hover는 기본으로 켜져 있어요. asChild로 button을 그려도 글자는 왼쪽에 서요',
      },
      {
        part: 'media',
        label: 'Media',
        note: '아이콘, Avatar, 이미지 중 하나. variant로 모양이 갈려요(icon은 사각 배경, avatar는 원형, image는 둥근 사각)',
        optional: true,
      },
      { part: 'content', label: 'Content', note: 'Title과 Description을 세로로 쌓아요. 남는 폭을 모두 차지해요' },
      { part: 'actions', label: 'Actions', note: '버튼 등 상호작용 요소. 폭이 모자라도 줄어들지 않아요', optional: true },
    ],
    properties: [
      {
        name: 'variant',
        title: 'Variant',
        description: '행의 배경과 테두리를 정해요.',
        display: 'row',
        options: [
          { value: 'default', note: '배경도 테두리도 없어요' },
          { value: 'outline', note: '테두리와 카드 배경. 홀로 두드러져야 하는 행' },
          { value: 'muted', note: '옅은 배경. 부차적인 내용' },
        ],
      },
      {
        name: 'size',
        title: 'Size',
        description: '안쪽 여백과 항목 사이 간격을 정해요.',
        display: 'row',
        options: [
          { value: 'xs', note: '가장 빽빽해요' },
          { value: 'sm', note: '표 위 도구줄처럼 밀도가 높은 자리' },
          { value: 'default', note: '기본' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'item-vs-field',
        title: 'Item vs Field',
        body: 'Item과 Field를 구분해요. Field는 Checkbox, Input, Radio, Select 같은 입력을 보여요. 제목, 설명, 동작만 보이면 Item으로 충분해요.',
        do: ['입력이 필요하면 Field를, 내용만 보이면 Item을 써요'],
        dont: ['입력 컨트롤을 Item 안에 직접 욱여넣지 않아요'],
      },
      {
        id: 'separator-between-items',
        title: 'Separators between items',
        body: '구분선은 손으로 넣어요. ItemGroup은 세로로 쌓기만 할 뿐 항목 사이에 선을 스스로 긋지 않아요.',
        do: ['항목 사이에 선이 필요하면 ItemSeparator를 직접 넣어요'],
        dont: ['ItemGroup이 알아서 선을 그어 줄 거라 기대하지 않아요'],
      },
      {
        id: 'static-row-cancels-hover',
        title: 'Static rows',
        body: '눌러도 반응 없는 행은 hover를 꺼요. Item은 기본으로 hover 배경이 켜져 있어요. 누를 수 없는 순수 표시용 행에 그대로 두면 누를 수 있다고 착각해요.',
        do: ["동작이 없는 Item에는 className='hover:bg-transparent'를 줘요"],
        dont: ['눌러도 아무 일도 없는 행에 hover 배경을 그대로 남기지 않아요'],
      },
      {
        id: 'size-matches-density',
        title: 'Size and density',
        body: '밀도에 맞는 size를 써요. 한 화면에 많은 행을 보여야 하면 여백부터 줄여요.',
        do: ['표 위 도구줄, 좁은 사이드바는 xs, sm을, 일반 목록은 default를 써요'],
        dont: ['빽빽해야 하는 자리에 default 여백을 그대로 두지 않아요'],
      },
    ],
    usage: [
      { id: 'notification-list', title: '알림 목록', note: '아이콘 media와 제목, 설명, 오른쪽에 시간을 나란히 둬요' },
      { id: 'settings-row', title: '설정 행', note: '제목, 설명 옆에 Switch나 Button 같은 동작 하나를 둬요' },
      { id: 'search-result', title: '검색 결과', note: 'Avatar media로 사람을, 오른쪽 동작으로 팔로우 같은 즉시 실행을 둬요' },
      { id: 'option-picker', title: '옵션 고르기', note: 'outline variant로 카드처럼 두드러지게 하고 고른 항목만 강조해요' },
    ],
    cases: [
      { id: 'no-media', title: '미디어가 없는 경우', note: 'ItemMedia 없이 Content만으로도 충분해요' },
      { id: 'title-only', title: '설명 없이 제목만 있는 경우', note: 'Description 없이 Title만 두어도 세로 정렬이 어긋나지 않아요' },
      { id: 'long-description', title: '설명이 긴 경우', note: '한 줄로 자르고 말줄임표로 나머지를 감춰요' },
      { id: 'narrow-screen', title: '좁은 화면', note: 'Content가 줄어들고 Actions는 줄어들지 않아 잘리지 않아요' },
    ],
    verified: false,
  },
  {
    id: 'metric-card',
    name: 'Metric Card',
    aliases: ['통계 카드', 'KPI 카드', '지표 카드', 'kpi'],
    category: 'data-display',
    status: 'stable',
    addedIn: 'v0.21.0',
    changedIn: 'v0.32.0',
    purpose: '라벨 + 큰 숫자 + 증감을 한 타일로 보여요. 대시보드 어디에나 반복되는 KPI 조합을 Card로 매번 손으로 짜지 않도록 승격한 것이에요.',
    whenToUse: [
      '대시보드에서 라벨, 큰 숫자, 증감을 한 타일로 보일 때 써요.',
    ],
    whenNotToUse: [
      '값을 컴포넌트 안에서 포맷하지 않아요. 포맷된 문자열로 넘겨요.',
    ],
    accessibility: [
      'hint 아이콘은 aria-label("라벨 설명")로 읽히고 Tooltip으로 설명을 보여요.',
    ],
    related: [
      { id: 'card', why: '타일의 틀' },
      { id: 'trend-badge', why: '증감 표시' },
      { id: 'tooltip', why: 'hint 설명' },
    ],
    anatomy: [],
    properties: [
      {
        name: 'variant',
        title: 'Variant',
        description: '타일을 Card의 어느 variant로 그릴지 정해요. 놓인 바탕에 맞춰 골라요. 기본은 canvas 바탕 위의 surface이고, 흰 면 위에서는 outlined를 넘겨요.',
        display: 'row',
        options: [
          { value: 'surface', note: '기본. App Shell 본문처럼 canvas 바탕 위에 바로 놓일 때' },
          { value: 'outlined', note: '흰 면이나 다른 Card 안에 놓일 때' },
        ],
      },
      {
        name: 'delta',
        title: 'Delta',
        description: 'Trend Badge를 보일지 정해요. deltaPct를 생략하면 Trend Badge 없이 값만 보여요.',
        display: 'row',
        options: [
          { value: 'shown', note: '기본. 이전 기간과 비교할 값이 있을 때' },
          { value: 'hidden', note: '첫 집계처럼 비교할 이전 값이 아직 없을 때' },
        ],
      },
      {
        name: 'hint',
        title: 'Hint',
        description: '라벨 옆에 설명 Tooltip을 보일지 정해요.',
        display: 'row',
        options: [
          { value: 'hidden', note: '기본' },
          { value: 'shown', note: '지표 이름만으로 뜻이 짐작되지 않을 때' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'value-already-formatted',
        title: 'Formatted values',
        body: '값은 이미 포맷된 문자열로 받아요. 단위(₩, %, 만 단위 축약 등)는 서비스마다 다른 규칙이라 이 컴포넌트가 알지 못해요. 호출하는 쪽이 포맷을 마친 문자열을 value로 넘겨요.',
        do: ['호출부의 format 유틸로 통화, 퍼센트, 단위를 미리 붙인 문자열을 넘겨요'],
        dont: ['MetricCard 안에 단위나 자릿수 포맷 로직을 새로 넣지 않아요'],
      },
      {
        id: 'tooltip-provider-required',
        title: 'Tooltip provider',
        body: 'hint를 쓰려면 TooltipProvider가 필요해요. 호출하는 쪽에서 트리를 TooltipProvider로 감싸지 않으면 hint가 있을 때 런타임 에러가 나요. 이 저장소는 AppShell이 최상단에서 이미 감싸므로 별도 조치 없이 안전해요.',
        do: ['앱 최상단(AppShell 등)에서 TooltipProvider로 트리를 감싼 뒤 hint를 써요'],
        dont: ['TooltipProvider 없는 트리에 hint만 급하게 추가하지 않아요'],
      },
    ],
    usage: [
      { id: 'dashboard-grid', title: '대시보드 KPI 그리드', note: '여러 MetricCard를 canvas 바탕 위에 grid로 나란히 두어 핵심 지표를 한눈에 봐요' },
      { id: 'with-hint', title: '설명이 필요한 지표', note: '지표 이름만으로 뜻이 짐작되지 않을 때 hint로 보충해요' },
      {
        id: 'on-canvas',
        title: 'canvas 바탕 위의 요약 타일',
        note: 'App Shell 본문에 바로 놓이면 기본값 그대로 다른 구획처럼 테두리 없는 흰 면(surface)으로 보여요. 흰 면이나 다른 Card 안에서는 variant를 outlined로 넘겨요',
      },
    ],
    cases: [
      { id: 'no-delta', title: '증감이 없는 경우', note: 'deltaPct를 생략하면 Trend Badge 없이 값만 보여요' },
      { id: 'negative-value', title: '값 자체가 음수인 경우', note: '순손실처럼 값 자체가 음수여도 포맷은 호출부 책임이라 그대로 보여요' },
    ],
    verified: true,
  },
  {
    id: 'page-header',
    name: 'Page Header',
    aliases: ['페이지 헤더', '페이지 타이틀', '상단 타이틀', 'title bar', 'page title'],
    category: 'data-display',
    status: 'stable',
    addedIn: 'v0.21.0',
    changedIn: 'v0.32.0',
    purpose: '페이지 상단의 타이틀 영역이에요. 제목과 설명을 왼쪽에, 기간 선택 같은 동작을 오른쪽에 둬요.',
    whenToUse: [
      '페이지 맨 위에 제목, 설명, 기간 선택 같은 동작을 둘 때 써요.',
    ],
    whenNotToUse: [
      '한 페이지에 둘 이상 두지 않아요.',
    ],
    accessibility: [
      '제목은 h1로 그려져요. 한 페이지에 하나만 써요.',
    ],
    related: [
      { id: 'breadcrumb', why: '제목 위 지금 위치' },
      { id: 'button', why: '오른쪽 동작' },
    ],
    anatomy: [],
    properties: [
      {
        name: 'description',
        title: 'Description',
        description: '제목 아래 설명 한 줄을 보일지 정해요.',
        display: 'row',
        options: [
          { value: 'shown', note: '이 페이지가 무엇인지 한 줄로 보탤 말이 있을 때' },
          { value: 'hidden', note: '기본. 제목만으로 충분할 때' },
        ],
      },
      {
        name: 'actions',
        title: 'Actions',
        description: '오른쪽에 놓일 동작 영역이 있을지 정해요. 기간 선택 Tabs, 주요 동작 Button 등 무엇이든 그대로 꽂아요.',
        display: 'row',
        options: [
          { value: 'shown', note: '기간 선택, 새로 만들기 같은 페이지 단위 동작이 있을 때' },
          { value: 'hidden', note: '기본' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'one-per-page',
        title: 'One per page',
        body: '한 페이지에 하나만 써요. 이 컴포넌트의 제목은 h1이에요. 페이지의 진짜 제목을 맡아요. 목록과 상세를 한 화면에 나란히 두는 레이아웃이라도 페이지 제목은 하나여야 하므로, PageHeader도 하나만 둬요.',
        do: ['페이지 최상단에 정확히 하나만 둬요'],
        dont: ['같은 페이지 안에 PageHeader를 두 번 이상 두지 않아요'],
      },
      {
        id: 'actions-agnostic',
        title: 'Actions slot',
        body: 'actions 슬롯은 안의 내용을 몰라요. 기간 선택 Tabs, 필터, 주요 동작 Button 등 어떤 조합이 오는지 이 컴포넌트는 알 필요가 없어요. 배치(오른쪽 정렬, 좁은 화면에서 줄바꿈)만 책임져요.',
        do: ['필요한 조합을 actions에 그대로 꽂아요'],
        dont: ['특정 액션 UI를 가정한 로직을 PageHeader 안에 넣지 않아요'],
      },
      {
        id: 'narrow-screens',
        title: 'Narrow screens',
        body: 'sm 미만에서는 제목과 actions가 세로로 쌓여요. 화면 폭에 따라 바뀌는 배치라 문서 안 상자에서는 보일 수 없고, 브라우저 폭을 좁히면 볼 수 있어요.',
      },
    ],
    usage: [
      { id: 'list-page-title', title: '목록 페이지 제목', note: '제목과 함께 기간 선택 Tabs를 오른쪽에 둬요' },
      { id: 'detail-page-title', title: '상세 페이지 제목', note: '제목 아래 설명 한 줄로 대상의 맥락을 보태요' },
    ],
    cases: [
      { id: 'no-description', title: '설명이 없는 경우', note: '설명 없이 제목만 보여요' },
    ],
    verified: true,
  },
  {
    id: 'resizable',
    name: 'Resizable',
    aliases: ['크기 조절', '분할', 'split', 'panel', '패널'],
    category: 'data-display',
    status: 'stable',
    addedIn: 'v0.16.0',
    changedIn: 'v0.32.0',
    purpose: '화면을 여러 패널로 나누고, 경계를 드래그해 각 패널의 크기를 바꾸게 해요.',
    verified: true,
    whenToUse: [
      '화면을 패널로 나누고 경계를 끌어 크기를 바꾸게 할 때 써요.',
    ],
    whenNotToUse: [
      '패널이 끝까지 좁아지게 두지 않아요. 최소 크기를 정해요.',
    ],
    accessibility: [
      '핸들은 포커스를 받고 방향키로도 크기를 조절해요.',
    ],
    related: [],
    anatomy: [
      {
        part: 'handle',
        label: 'Handle',
        note: '패널 사이의 경계선과 가운데 그립 아이콘(선택). 포커스되면 ring',
      },
    ],
    properties: [
      {
        name: 'orientation',
        title: 'Orientation',
        description: '패널이 가로로 나뉘는지 세로로 나뉘는지 정해요.',
        display: 'row',
        options: [
          { value: 'horizontal', note: '좌우로 나뉘어요' },
          { value: 'vertical', note: '위아래로 나뉘어요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'min-size',
        title: 'Set a minimum size',
        body: '패널을 끝까지 좁히면 안의 내용이 잘리거나 아예 안 보이게 돼요. 각 패널에 최소 크기를 둬 내용이 항상 읽히게 해요.',
        do: ['각 패널에 defaultSize, minSize를 두어 너무 좁아지지 않게 해요'],
        dont: ['최소 크기 없이 패널이 0까지 줄어들게 두지 않아요'],
      },
      {
        id: 'behavior',
        title: 'Behavior',
        body: '그립 아이콘은 끌 수 있다는 것을 알려요. 세로 분할에서는 가로선으로, 가로 분할에서는 세로선으로 90도 돌아요. 키보드 방향키로도 크기를 조절해요.',
      },
      {
        id: 'narrow-screens',
        title: 'Narrow screens',
        body: 'Resizable 자체는 반응형을 강제하지 않아요. 좁은 화면에서 끌어서 나누는 대신 위아래로 쌓을지는 호출하는 쪽이 정해요.',
      },
    ],
    usage: [
      { id: 'master-detail', title: '마스터-디테일', note: '왼쪽은 목록, 오른쪽은 선택한 항목의 상세, 전형적인 좌우 분할이에요.' },
      { id: 'vertical-split', title: '세로 분할', note: '위는 미리보기, 아래는 로그처럼 위아래로 나뉜 배치.' },
    ],
    cases: [
    ],
  },
  {
    id: 'scroll-area',
    name: 'Scroll Area',
    aliases: ['스크롤 영역', '스크롤바', 'scrollbar', '스크롤', '넘치는 내용'],
    category: 'data-display',
    status: 'stable',
    addedIn: 'v0.12.0',
    changedIn: 'v0.32.0',
    purpose:
      '브라우저의 기본 스크롤바는 운영체제마다 다르게 생기고 다크 모드에서 색이 따라오지 않아요. Radix가 그 자리에 자기 스크롤바를 그려 토큰으로 칠할 수 있게 해요. 굴리는 일 자체는 브라우저가 그대로 해요.',
    whenToUse: [
      '높이나 너비를 정한 자리 안에서 내용이 넘칠 때 써요.',
    ],
    whenNotToUse: [
      '페이지 전체를 감싸지 않아요.',
      '화면 틀의 스크롤 면은 scrollbar-none으로 둬요.',
    ],
    accessibility: [
      '넘치는 상자는 브라우저가 포커스를 줄 수 있지만 모든 브라우저가 그렇지는 않아요. 안에 포커스 가능한 요소를 두어 키보드 통로를 만들어요.',
    ],
    related: [
      { id: 'table', why: '표의 가로 스크롤' },
    ],
    anatomy: [
      { part: 'viewport', label: 'Viewport', note: '실제로 넘치고 굴러가는 자리. 부모가 준 크기 안에서만 동작해요' },
      { part: 'content', label: 'Content', note: 'Viewport 안에 놓이는 내용' },
      { part: 'scrollbar', label: 'Scrollbar', note: '방향마다 하나. hover면 마우스가 올라왔을 때만 보여요' },
      { part: 'thumb', label: 'Thumb', note: 'Scrollbar 안에서 움직이는 막대. bg-muted-foreground' },
    ],
    properties: [
      {
        name: 'orientation',
        title: 'Orientation',
        description: '어느 쪽으로 넘치는 내용을 굴릴지 정해요.',
        display: 'row',
        options: [
          { value: 'vertical', note: '기본. 세로로 넘치는 목록' },
          { value: 'horizontal', note: '가로로 넓은 표' },
          { value: 'both', note: '넓고 긴 표. 스크롤바 둘이 모서리에서 만나요' },
        ],
      },
      {
        name: 'visibility',
        title: 'Visibility',
        description: '스크롤바를 언제 보일지 정해요. Radix의 type prop 중 이 시스템이 쓰는 두 값이에요.',
        display: 'row',
        options: [
          { value: 'hover', note: '기본. 마우스가 올라왔을 때만 보여요' },
          { value: 'always', note: '늘 보여요. 굴러간다는 사실 자체가 중요한 자리' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'fixed-size-only',
        title: 'Fixed-size areas',
        body: '높이나 너비를 정한 자리에만 써요. 스크롤 영역은 자기 크기를 스스로 정하지 않아요. 부모가 크기를 주지 않으면 아무것도 굴러가지 않고 내용이 그대로 늘어나요.',
        do: ['h-40처럼 높이를 정한 상자 안에 놓아요'],
        dont: ['크기를 주지 않은 채로 놓아 내용이 그대로 늘어나게 하지 않아요'],
      },
      {
        id: 'dont-wrap-whole-page',
        title: 'Whole page',
        body: '페이지 전체를 감싸지 않아요. 브라우저의 스크롤을 대신하면 브라우저가 되돌려 주던 스크롤 위치가 사라져요.',
        do: ['Sheet의 본문, 카드 안의 목록처럼 크기가 정해진 자리에만 써요'],
        dont: ['main이나 페이지 전체를 ScrollArea로 감싸지 않아요'],
      },
      {
        id: 'show-horizontal-cutoff',
        title: 'Horizontal cutoff',
        body: '가로로 잘린다는 것을 보여요. 가로 스크롤은 세로보다 알아채기 어려워요. 오른쪽 끝에 그림자나 흐림을 두어 더 있다는 것을 알려요.',
        do: ['넓은 표의 오른쪽 끝에 그림자를 두어 더 있다는 것을 알려요'],
        dont: ['가로로 잘린 표를 아무 신호 없이 그대로 두지 않아요'],
      },
      {
        id: 'set-always-visible-when-it-matters',
        title: 'Always-visible scrollbar',
        body: "늘 보일 자리를 정해요. hover로 두면 마우스가 없는 화면에서 '더 있다'는 신호가 사라져요. 목록이 굴러간다는 사실 자체가 중요한 자리에는 always를 써요.",
        do: ['목록이 굴러간다는 사실 자체가 중요한 자리에는 visibility를 always로 둬요'],
        dont: ["always가 필요한 자리에 기본값인 hover를 그대로 두어 신호를 놓치지 않아요"],
      },
      {
        id: 'choose-over-scrollbar-none',
        title: 'Scroll Area vs scrollbar-none',
        body: '막대만 감출지 새로 그릴지 갈라요. src/styles/tokens.css의 scrollbar-none은 막대만 감추고 스크롤은 그대로 둬요. ScrollArea는 반대로 막대를 감추는 대신 Radix가 새로 그린 막대로 바꿔요. 그 자리에 스크롤이 있다는 사실 자체를 보여야 하는지가 둘을 갈라요. 본문과 왼쪽 메뉴처럼 화면 높이를 채우는 화면 틀의 스크롤 면은 둘 다 scrollbar-none으로 같은 규칙을 써요. 끝이 화면 아래로 잘려 보여 더 있다는 것이 이미 드러나기 때문이에요. 기본 막대의 색은 tokens.css의 color-scheme이 테마에 맞추므로, 다크에서 색이 안 맞는 일은 없어요.',
        do: [
          '본문과 왼쪽 메뉴처럼 화면 틀을 이루는 스크롤 면에는 scrollbar-none을 써요',
          '작은 상자 안에서 더 있다는 것 자체를 알려야 하는 자리에는 ScrollArea를 써요',
        ],
        dont: ['화면 틀의 두 스크롤 면에 서로 다른 막대 규칙을 두지 않아요'],
      },
      {
        id: 'keyboard-focus-path',
        title: 'Keyboard path',
        body: '포커스 가능한 요소로 통로를 만들어요. Radix는 Viewport에 tabIndex를 주지 않아요. 그래도 내용이 실제로 넘치면 브라우저가 스크롤 컨테이너 자체를 포커스 가능한 자리로 다뤄 Tab으로 닿기도 해요(Chrome 127+). 다만 넘치지 않는 상자는 그 대상이 아니고 이 동작을 아직 하지 않는 브라우저도 있어, 이 길에만 기대면 어디서 통할지가 갈려요. 안에 링크, 버튼, 입력처럼 포커스를 받는 요소를 두면 그것이 어디서나 통로가 되어, 거기서부터 방향키로 나머지를 훑을 수 있어요.',
        do: [
          '안에 최소 하나는 포커스 가능한 요소(버튼, 링크, 입력)를 두어 브라우저를 가리지 않는 키보드 통로를 만들어요',
          '포커스 가능한 요소가 전혀 없는 순수 텍스트라면, 이 상자에 키보드로 닿을지가 브라우저와 넘침 여부에 달린다는 것을 알고 써요',
        ],
      },
    ],
    usage: [
      { id: 'sheet-body', title: 'Sheet의 본문', note: '머리와 발을 고정하고 본문만 굴려요' },
      { id: 'popover-list', title: '긴 목록이 든 Popover', note: 'Popover 안에서 목록만 따로 굴려요' },
      { id: 'wide-table', title: '넓은 표', note: '열이 많은 표를 가로로 굴려요' },
      { id: 'log-viewer', title: '로그 보기', note: '길게 이어지는 로그를 정해진 높이 안에서 굴려요' },
    ],
    cases: [
      { id: 'short-content', title: '내용이 짧은 경우', note: '넘치지 않으면 스크롤바 자체가 나오지 않아요' },
      { id: 'both-directions', title: '가로, 세로 둘 다 넘치는 경우', note: '스크롤바 둘이 모서리에서 Corner로 만나요' },
      { id: 'always-visible', title: '스크롤바를 늘 보이는 경우', note: 'visibility가 always면 마우스와 무관하게 보여요' },
      { id: 'narrow-screen', title: '좁은 화면', note: 'w-full max-w-*로 두어 폭이 줄어들어도 상자가 따라 줄어들어요' },
    ],
    verified: false,
  },
  {
    id: 'separator',
    name: 'Separator',
    aliases: ['구분선', '디바이더', 'divider', 'hr', '선'],
    category: 'data-display',
    status: 'stable',
    addedIn: 'v0.9.0',
    changedIn: 'v0.32.0',
    purpose: '가로 또는 세로로 선을 그어 화면의 영역을 나눠요. 기본은 장식이므로 뜻이 있는 경계에서만 decorative를 거짓으로 둬요.',
    whenToUse: [
      '뜻이 있는 경계로 영역을 나눌 때 써요.',
    ],
    whenNotToUse: [
      '여백으로 충분하면 긋지 않아요.',
      '목록의 모든 항목 사이에 긋지 않아요.',
    ],
    accessibility: [
      '기본은 장식이라 읽히지 않아요. 뜻이 있는 경계에서만 decorative를 거짓으로 두어 role과 aria-orientation이 붙게 해요.',
    ],
    related: [
      { id: 'card', why: '안쪽 구획을 나눌 때' },
      { id: 'item', why: '항목 사이' },
    ],
    anatomy: [],
    properties: [
      {
        name: 'orientation',
        title: 'Orientation',
        description: '선을 가로로 그을지 세로로 그을지 정해요.',
        display: 'row',
        options: [{ value: 'horizontal' }, { value: 'vertical' }],
      },
    ],
    guidelines: [
      {
        id: 'meaningful-vs-decorative',
        title: 'Meaningful vs decorative',
        body: '뜻이 있는 경계와 장식을 구별해요. 메뉴에서 성격이 다른 묶음을 가르는 선은 뜻이 있고, 카드 안 구획을 나누는 선은 장식이에요. 스크린 리더가 읽어야 하는 것은 앞의 것뿐이에요.',
        do: ['성격이 다른 동작 묶음의 경계에는 decorative를 거짓으로 둬요'],
        dont: ['카드 안 구획처럼 장식으로 쓰는 선에 decorative를 거짓으로 두지 않아요'],
      },
      {
        id: 'no-line-when-spacing-suffices',
        title: 'Spacing first',
        body: '여백으로 충분하면 선을 긋지 않아요. 간격이 이미 묶음을 말하고 있으면 선은 잡음이에요.',
        do: ['넉넉한 간격만으로 구획을 나눌 수 있는지 먼저 살펴요'],
        dont: ['이미 여백이 구획을 나누고 있는데 선을 더하지 않아요'],
      },
      {
        id: 'not-between-every-item',
        title: 'Not between every item',
        body: '목록의 모든 항목 사이에 긋지 않아요. 선이 많아지면 각각의 뜻이 사라져요.',
        do: ['성격이 다른 묶음 사이에만 선을 그어요'],
        dont: ['목록의 항목마다 선을 넣지 않아요'],
      },
    ],
    usage: [
      { id: 'card-section', title: '카드 안의 구획', note: '테두리 있는 상자 안에서 서로 다른 정보 구획을 나눠요' },
      { id: 'menu-group', title: '메뉴 항목 묶음 사이', note: '성격이 다른 동작 묶음의 경계를 알려요' },
      { id: 'toolbar-group', title: '툴바의 동작 묶음 사이', note: '관련 있는 동작끼리 묶어요' },
      { id: 'form-section', title: '폼의 구획', note: '입력 항목이 많은 폼에서 구획을 나눠요' },
    ],
    cases: [
      { id: 'vertical-height', title: '세로 구분선의 높이', note: '부모가 높이를 정해야 세로 구분선이 보여요' },
      { id: 'spacing-sufficient', title: '여백만으로 충분한 경우', note: '선 없이 간격만으로 구획을 나눠요' },
      { id: 'asymmetric-margin', title: '양옆 여백이 다른 경우', note: '툴바처럼 시작 여백과 끝 여백이 다르게 그어져요' },
    ],
    verified: false,
  },
  {
    id: 'table',
    name: 'Table',
    aliases: ['테이블', '표', '목록', 'grid', 'list'],
    category: 'data-display',
    status: 'stable',
    addedIn: 'v0.8.0',
    changedIn: 'v0.32.0',
    purpose: '어드민의 중심 화면이에요. 여러 행의 데이터를 칸으로 나누어 보이고, 정렬 가능한 열은 이름을 누르는 단추로, 지금 방향은 aria-sort로 드러내요. 다음 방향을 고르는 일은 호출하는 쪽의 몫이에요.',
    whenToUse: [
      '여러 행의 데이터를 칸으로 나눠 보일 때 써요.',
    ],
    whenNotToUse: [
      '정렬, 페이지, 선택을 한 벌로 갖춰야 하면 Data Table을 써요.',
    ],
    accessibility: [
      '표마다 label을 줘 가로로 구르는 영역의 이름(role="region")으로 읽혀요.',
      '정렬 가능한 열은 이름이 단추가 되고 aria-sort로 방향을 알려요.',
    ],
    related: [
      { id: 'data-table', why: '정렬, 페이지, 선택을 갖출 때' },
      { id: 'card', why: '표 묶음을 감싸는 surface' },
      { id: 'pagination', why: '쪽 이동' },
    ],
    anatomy: [
      { part: 'header', label: 'Header', note: 'bg-surface-raised. 열 이름을 담는 행. text-caption-1-semibold' },
      { part: 'row', label: 'Row', note: '높이는 density가 정해요. --spacing-row 또는 --spacing-row-compact' },
      { part: 'cell', label: 'Cell', note: 'text-body-3-regular. 숫자 칸은 text-right에 tabular-nums' },
      {
        part: 'select-cell',
        label: 'Select cell',
        note: 'Checkbox를 그대로 재사용해요',
        optional: true,
      },
      {
        part: 'sort-indicator',
        label: 'Sort indicator',
        note: '정렬 가능한 열 이름 옆의 방향 아이콘. TableHead의 sortable로 켜요',
        optional: true,
      },
    ],
    /*
     * 설계 문서는 state에 loading·empty를 함께 두었지만 코드로 옮기며
     * 걷어냈다. default·hover·selected는 행 하나의 상호작용 상태라
     * 격자 한 칸에 행 하나를 두면 그대로 보인다. loading과 empty는
     * 행이 아니라 표 전체가 행 대신 무엇을 채우는지의 문제라 같은
     * 격자에서 '한 축만 바꾼' 비교가 되지 않는다 — 격자 옆 칸은
     * 여전히 행 하나인데 이 칸만 표 전체가 스켈레톤이나 빈 상태로
     * 바뀌어 버린다. 설계 문서의 Cases에도 이미 '빈 목록'·'불러오는
     * 중'이 예외 상황으로 따로 있으므로, 그 자리에서 표 전체를 실제
     * 크기로 보인다 — 격자 한 칸보다 표 전체를 보여주는 자리가
     * 정직하다. 같은 이유로 '빈 상태'도 anatomy 부위 목록에 두지
     * 않는다 — 행이 있는 인스턴스와 함께 보일 수 없으니 부위가
     * 아니라 상태다(Avatar의 image·fallback과 반대로, 이쪽은 상태
     * 쪽을 anatomy에서 뺐다).
     */
    properties: [
      {
        name: 'density',
        title: 'Density',
        description: 'Foundations의 Spacing이 정한 밀도 축이에요. 행 높이를 --spacing-row 계열 토큰으로 정해요.',
        display: 'row',
        options: [
          { value: 'compact', note: '행이 많은 표. 목록, 로그' },
          { value: 'default', note: '기본. 담당자 사진처럼 세로 공간이 필요한 칸이 있을 때' },
        ],
      },
      {
        name: 'state',
        title: 'State',
        description: '행 하나의 상호작용 상태를 나타내요. loading, empty는 행이 아니라 표 전체의 모습이라 이 축에 두지 않아요. Cases에서 표 전체로 봐요.',
        display: 'grid',
        options: [
          { value: 'default' },
          { value: 'selected', note: 'Checkbox로 고른 행. bg-accent' },
          { value: 'hover', note: '포인터가 올라간 동안. 배경으로 나타내요. 행은 면이지 테두리 있는 컨트롤이 아니에요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'follow-the-surface',
        title: 'Surface color',
        body: "표가 놓인 면을 따라가요. 머리 행과 고정 머리 칸은 구획 안 묶음 층이라 surface-raised로 칠해요. 고정 칸은 가로로 구를 때 밑을 가려야 해서 표가 놓인 면의 색(--table-surface)으로 칠하고, 알려 준 면이 없으면 background를 써요. variant 'surface'인 Card 안에서는 Card가 card를 알려 주고, 흰 구획이 표의 틀이 되어 표 그릇의 바깥선을 그리지 않아요.",
        do: ["표는 variant 'surface', padding 'none'인 Card 안에 둬요"],
        dont: ['Card surface 안의 표에 바깥선을 다시 두르지 않아요', '고정 칸 바탕을 화면마다 따로 칠하지 않아요'],
      },
      {
        id: 'numeric-align',
        title: 'Numeric alignment',
        body: '숫자는 오른쪽으로 정렬해요. 자릿수가 다른 값도 한눈에 크기를 비교할 수 있어요.',
        do: ['금액, 개수 같은 숫자 칸은 text-right로 정렬해요'],
        dont: ['숫자 칸을 글자 칸과 같은 왼쪽 정렬로 두지 않아요'],
      },
      {
        id: 'clickable-row-affordance',
        title: 'Clickable row affordance',
        body: '행 전체를 누를 수 있게 하려면 그 사실을 보여요. 커서만 바뀌면 상세 화면으로 이동하는지 알기 어려워요.',
        do: ['행 hover에서 배경이 바뀌는 것 외에 화살표 같은 이동 표시를 함께 둬요'],
        dont: ['아무 표시 없이 행 전체를 누르면 다른 화면으로 이동하게 하지 않아요'],
      },
      {
        id: 'horizontal-scroll-fixed-column',
        title: 'Horizontal scroll, fixed column',
        body: '열이 화면보다 넓으면 표 안에서 가로로 스크롤하고 첫 열은 고정해요. 스크롤하는 동안에도 어느 행인지 놓치지 않아야 해요.',
        do: ['첫 열에 sticky를 켜 가로로 스크롤해도 행을 식별할 수 있게 해요'],
        dont: ['첫 열까지 함께 흘러가게 두어 스크롤하면 어느 행인지 알 수 없게 하지 않아요'],
      },
      {
        id: 'behavior',
        title: 'Behavior',
        body: 'sortable을 켜면 열 이름이 단추가 되어 누를 수 있고, aria-sort로 지금 방향을 알려요. 다음 방향을 정해 sortDirection으로 넘기는 것은 호출하는 쪽이에요.',
      },
    ],
    usage: [
      { id: 'user-list', title: '사용자 목록', note: '이름 옆에 Avatar, 상태 칸에 Badge를 써요' },
      { id: 'order-history', title: '주문 내역', note: '금액은 오른쪽 정렬, 상태는 Badge로 보여요' },
      { id: 'log', title: '로그', note: '시간순으로 쌓이는 단순한 표. 꾸밈 없이 글자만 나열해요' },
      {
        id: 'bulk-selection',
        title: '선택과 대량 작업',
        note: 'Checkbox로 고르고, 선택 개수와 대량 작업을 위에, Pagination을 아래에 둬요',
      },
    ],
    cases: [
      { id: 'empty-list', title: '빈 목록', note: '머리는 남기고 본문에 안내 문구 한 줄을 둬요' },
      { id: 'loading', title: '불러오는 중', note: '행 자리에 Skeleton을 두어 곧 채워질 것을 알려요' },
      { id: 'missing-value', title: '값이 없는 칸', note: '빈칸으로 두지 않고, 로 값이 없음을 밝혀요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '표 안에서 가로로 스크롤되고 첫 열은 고정된 채 남아요' },
    ],
    verified: true,
  },
  {
    id: 'trend-badge',
    name: 'Trend Badge',
    aliases: ['증감 배지', '증감률', '트렌드 배지', 'delta', 'trend'],
    category: 'data-display',
    status: 'stable',
    addedIn: 'v0.21.0',
    changedIn: 'v0.32.0',
    purpose: '증감률을 화살표와 색으로 보여요. 색만으로 좋고 나쁨을 말하지 않아요.',
    whenToUse: [
      '증감률을 화살표와 색으로 보일 때 써요.',
    ],
    whenNotToUse: [
      '방향과 좋고 나쁨을 같은 것으로 다루지 않아요.',
    ],
    accessibility: [
      '색만으로 좋고 나쁨을 말하지 않고 화살표와 부호를 함께 둬요.',
    ],
    related: [
      { id: 'badge', why: '짧은 상태' },
      { id: 'metric-card', why: 'KPI 타일의 증감' },
    ],
    anatomy: [],
    properties: [
      {
        name: 'direction',
        title: 'Direction',
        description: '증감의 방향을 정해요. 화살표 모양과 부호(+)를 함께 바꿔요.',
        display: 'row',
        options: [
          { value: 'up', note: '증가. 화살표가 오른쪽 위를 향하고 +로 시작해요' },
          { value: 'down', note: '감소. 화살표가 오른쪽 아래를 향해요' },
        ],
      },
      {
        name: 'meaning',
        title: 'Meaning',
        description: '이 지표가 증가할 때 좋은 신호인지 정해요. 색은 방향이 아니라 이 값으로 정해져요.',
        display: 'row',
        options: [
          { value: 'higher-better', note: '기본. 매출, 전환율처럼 증가가 좋은 지표' },
          { value: 'lower-better', note: '이탈률처럼 감소가 좋은 지표' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'color-alone',
        title: 'Color alone',
        body: '색만으로 좋고 나쁨을 말하지 않아요. 화살표 아이콘과 색이 항상 같이 붙어 방향과 뜻을 함께 전해요.',
        do: ['화살표와 색을 함께 써요'],
        dont: ['화살표 없이 색만으로 증감의 좋고 나쁨을 전하지 않아요'],
      },
      {
        id: 'direction-vs-meaning',
        title: 'Direction vs meaning',
        body: '방향과 좋고 나쁨을 헷갈리지 않아요. 증가(위쪽 화살표)가 항상 좋은 신호는 아니에요. 이탈률처럼 감소가 좋은 지표는 higherIsBetter를 false로 두어, 증가해도 destructive 색이 붙게 해요.',
        do: ['호출하는 쪽에서 이 지표의 증가가 좋은지 나쁜지를 판단해 higherIsBetter를 넘겨요'],
        dont: ['모든 지표에 higherIsBetter 기본값(true)을 그대로 쓰지 않아요'],
      },
    ],
    usage: [
      { id: 'metric-card-delta', title: 'MetricCard의 증감 표시', note: '라벨과 큰 숫자 옆에 붙여 증감을 함께 보여요' },
      { id: 'table-cell-delta', title: '표 셀의 증감 열', note: '행마다 직전 기간 대비 증감을 짧게 보여요' },
    ],
    cases: [
      { id: 'zero', title: '증감이 0%인 경우', note: '0은 증가로 보고 +0.0%로 표시해요' },
      { id: 'large-number', title: '자릿수가 늘어난 경우', note: '두 자리 이상이어도 줄바꿈하지 않아요' },
    ],
    verified: true,
  },
  {
    id: 'chart-area',
    name: 'Chart Area',
    aliases: ['영역 차트', '에어리어 차트', 'area chart'],
    category: 'chart',
    status: 'stable',
    addedIn: 'v0.18.0',
    changedIn: 'v0.32.0',
    purpose: '시간에 따른 값의 흐름을 채워진 영역으로 보여요. 값 자체보다 크기, 비중의 인상을 강조할 때 막대, 선보다 나아요.',
    whenToUse: [
      '시간에 따른 값의 흐름에서 크기, 비중의 인상을 강조할 때 써요.',
    ],
    whenNotToUse: [
      '계열이 하나면 stacked를 켜지 않아요.',
    ],
    accessibility: [
      '차트에는 소스에 접근 가능한 이름이 없어요. 값은 범례나 곁의 글로도 보여요.',
    ],
    related: [
      { id: 'chart-line', why: '늘고 주는 흐름만 볼 때' },
      { id: 'chart-bar', why: '카테고리를 비교할 때' },
    ],
    anatomy: [],
    properties: [
      {
        name: 'stacked',
        title: 'Stacked',
        description: '계열이 둘 이상일 때 겹쳐 쌓을지 정해요.',
        display: 'grid',
        options: [
          { value: 'off', note: '기본. 계열이 겹쳐 보여요' },
          { value: 'on', note: '계열이 쌓여 합계를 보여요' },
        ],
      },
      {
        name: 'gradient',
        title: 'Gradient',
        description: '채움을 단색으로 할지 그라데이션으로 할지 정해요.',
        display: 'grid',
        options: [
          { value: 'off', note: '기본. 단색 채움' },
          { value: 'on', note: '위에서 아래로 옅어지는 채움' },
        ],
      },
      {
        name: 'showLegend',
        title: 'Show legend',
        description: '계열 이름을 범례로 보일지 정해요. 정하지 않으면 계열이 둘 이상일 때 자동으로 켜져요.',
        display: 'grid',
        options: [
          { value: 'off', note: '기본. 범례를 꺼요' },
          { value: 'on', note: '계열 이름을 범례로 보여요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'stacked-needs-multiple-series',
        title: 'Stacked series',
        body: 'stacked는 계열이 둘 이상일 때만 뜻이 있어요. 계열이 하나면 stacked를 켜도 화면이 달라지지 않아요. 여러 항목의 합과 구성비를 함께 보일 때만 켜요.',
        do: ['계열이 둘 이상일 때 stacked로 합계와 구성비를 함께 보여요'],
        dont: ['계열이 하나뿐인데 stacked를 켜지 않아요'],
      },
    ],
    usage: [
      { id: 'visitor-trend', title: '방문자 추이', note: '단일 계열로 시간에 따른 값의 흐름을 보여요' },
      { id: 'channel-stacked', title: '플랫폼별 누적', note: '여러 계열을 stacked로 쌓아 합계와 구성비를 함께 보여요' },
    ],
    cases: [
      { id: 'gradient-fill', title: '그라데이션 채움', note: '단색보다 부드러운 인상이 필요할 때' },
    ],
    verified: true,
  },
  {
    id: 'chart-bar',
    name: 'Chart Bar',
    aliases: ['막대 차트', '바 차트', 'bar chart'],
    category: 'chart',
    status: 'stable',
    addedIn: 'v0.18.0',
    changedIn: 'v0.32.0',
    purpose: '카테고리별 값을 막대로 비교해요. 순위, 크기 비교의 기본 차트예요.',
    whenToUse: [
      '카테고리별 값을 견주거나 순위를 보일 때 써요.',
    ],
    whenNotToUse: [
      '이름이 길면 세로 막대 대신 가로 막대를 써요.',
    ],
    accessibility: [
      '차트에는 소스에 접근 가능한 이름이 없어요. 값은 범례나 곁의 글로도 보여요.',
    ],
    related: [
      { id: 'chart-line', why: '시간에 따른 흐름' },
      { id: 'chart-pie', why: '전체 대비 비율' },
    ],
    anatomy: [],
    properties: [
      {
        name: 'orientation',
        title: 'Orientation',
        description: '막대를 세로로 세울지 가로로 눕힐지 정해요.',
        display: 'grid',
        options: [
          { value: 'columns', note: '기본. 세로 막대' },
          { value: 'bars', note: '이름이 길거나 항목이 적어 순위 비교가 목적일 때' },
        ],
      },
      {
        name: 'stacked',
        title: 'Stacked',
        description: '계열이 둘 이상일 때 쌓아 보일지 정해요.',
        display: 'grid',
        options: [
          { value: 'off', note: '기본. 계열이 나란히 놓여요' },
          { value: 'on', note: '계열이 쌓여 합계를 보여요' },
        ],
      },
      {
        name: 'showLegend',
        title: 'Show legend',
        description: '계열 이름을 범례로 보일지 정해요. 정하지 않으면 계열이 둘 이상일 때 자동으로 켜져요.',
        display: 'grid',
        options: [
          { value: 'off', note: '기본. 범례를 꺼요' },
          { value: 'on', note: '계열 이름을 범례로 보여요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'bars-for-long-labels',
        title: 'Long labels',
        body: '이름이 길면 가로 막대를 써요. 세로 막대는 카테고리 이름이 길면 서로 겹치거나 잘려요. 이름이 길거나 항목 수가 적어 순위 비교가 목적이면 orientation을 bars로 바꿔요.',
        do: ['이름이 긴 카테고리는 가로 막대로 바꿔요'],
        dont: ['긴 이름을 세로 막대에 억지로 구겨 넣지 않아요'],
      },
    ],
    usage: [
      { id: 'monthly-visitors', title: '월별 방문자', note: '단일 계열로 시간에 따른 값을 비교해요' },
      { id: 'platform-stacked', title: '플랫폼별 방문자', note: '두 계열을 stacked로 쌓아 합계와 구성비를 함께 보여요' },
    ],
    cases: [
      { id: 'ranking-bars', title: '순위 비교', note: '항목 이름이 길 때 가로 막대로 바꿔요' },
    ],
    verified: true,
  },
  {
    id: 'chart-funnel',
    name: 'Chart Funnel',
    aliases: ['퍼널 차트', '깔때기 차트', 'funnel chart', '전환율'],
    category: 'chart',
    status: 'stable',
    addedIn: 'v0.21.0',
    changedIn: 'v0.32.0',
    purpose: '여러 단계를 거치며 줄어드는 값을 보여요. 어디서 많이 빠지는지, 처음부터 끝까지 몇 %가 남는지를 함께 봐요.',
    whenToUse: [
      '여러 단계를 거치며 줄어드는 값과 어디서 많이 빠지는지 보일 때 써요.',
    ],
    whenNotToUse: [
      '전체 대비로만 읽지 않아요. 직전 단계 대비로 읽어요.',
    ],
    accessibility: [
      '차트에는 소스에 접근 가능한 이름이 없어요. 단계별 값과 비율은 글로도 보여요.',
    ],
    related: [
      { id: 'chart-bar', why: '단계 없이 크기만 견줄 때' },
    ],
    anatomy: [],
    properties: [],
    guidelines: [
      {
        id: 'read-step-over-step',
        title: 'Step-over-step reading',
        body: '전체 대비가 아니라 직전 단계 대비로 읽어요. 초반 단계는 원래 모수가 커서 전체 대비 비율이 낮게 나오는 게 당연해요. 정작 봐야 할 것은 각 전환 지점에서 얼마나 새는가라, 도형 안 라벨은 직전 단계 대비 전환율을 보이고 전체 전환율은 위에 따로 한 줄로 둬요.',
        do: ['어디서 많이 빠지는지는 직전 단계 대비로 봐요'],
        dont: ['초반 단계의 낮은 전체 대비 비율만 보고 문제라 판단하지 않아요'],
      },
    ],
    usage: [
      { id: 'spin-funnel', title: '룰렛 참여 퍼널', note: '세션에서 확정까지 네 단계의 전환을 봐요' },
    ],
    cases: [
      { id: 'step-increase', title: '중간 단계가 늘어난 경우', note: '직전 대비 100%를 넘는 구간도 그대로 보여요' },
    ],
    verified: true,
  },
  {
    id: 'chart-line',
    name: 'Chart Line',
    aliases: ['선 차트', '꺾은선 그래프', '추세선', 'line chart'],
    category: 'chart',
    status: 'stable',
    addedIn: 'v0.18.0',
    changedIn: 'v0.32.0',
    purpose: '시간에 따라 값이 어떻게 늘고 주는지 보여요. 여러 계열을 겹쳐 비교할 때도 써요.',
    whenToUse: [
      '시간에 따라 값이 늘고 주는 흐름이나 여러 계열을 겹쳐 견줄 때 써요.',
    ],
    whenNotToUse: [
      '카테고리를 견주면 Chart Bar를 써요.',
    ],
    accessibility: [
      '차트에는 소스에 접근 가능한 이름이 없어요. 계열이 둘 이상이면 범례가 붙어 색 말고 이름으로도 가려요.',
    ],
    related: [
      { id: 'chart-area', why: '크기, 비중을 강조할 때' },
      { id: 'chart-bar', why: '카테고리 비교' },
    ],
    anatomy: [],
    properties: [
      {
        name: 'curveType',
        title: 'Curve type',
        description: '점 사이를 부드러운 곡선으로 이을지, 계단식으로 이을지 정해요.',
        display: 'grid',
        options: [
          { value: 'monotone', note: '기본. 부드러운 곡선' },
          { value: 'step', note: '값이 유지되다 갑자기 바뀌는 데이터(재고, 상태 등)' },
        ],
      },
      {
        name: 'showLegend',
        title: 'Show legend',
        description: '계열 이름을 범례로 보일지 정해요. 정하지 않으면 계열이 둘 이상일 때 자동으로 켜져요.',
        display: 'grid',
        options: [
          { value: 'off', note: '기본. 범례를 꺼요' },
          { value: 'on', note: '계열 이름을 범례로 보여요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'legend-for-multi-series',
        title: 'Legend',
        body: '계열이 둘 이상이면 범례가 자동으로 붙어요. 색만으로 계열을 구별하게 두지 않아요. 계열이 하나면 범례를 생략해요. 구별할 게 없기 때문이에요.',
        do: ['config에 시리즈를 둘 이상 넣으면 범례가 저절로 붙어요'],
        dont: ['계열이 하나뿐인데 범례를 억지로 붙이지 않아요'],
      },
    ],
    usage: [
      { id: 'signup-trend', title: '방문자 추이', note: '단일 계열로 시간에 따른 변화를 보여요' },
      { id: 'plan-comparison', title: '플랫폼별 비교', note: '두 계열을 겹쳐 시간에 따른 변화를 비교해요' },
    ],
    cases: [
      { id: 'with-dots', title: '포인트 표시', note: '데이터 포인트가 적어 각 지점을 눈에 띄게 해야 할 때' },
    ],
    verified: true,
  },
  {
    id: 'chart-pie',
    name: 'Chart Pie',
    aliases: ['파이 차트', '원형 차트', '도넛 차트', 'pie chart', 'donut chart'],
    category: 'chart',
    status: 'stable',
    addedIn: 'v0.18.0',
    changedIn: 'v0.32.0',
    purpose: '전체에서 각 항목이 차지하는 비율을 보여요. 항목이 4~6개 안팎일 때 가장 잘 읽혀요.',
    whenToUse: [
      '전체에서 각 항목이 차지하는 비율을 보일 때 써요. 항목이 4~6개 안팎일 때 잘 읽혀요.',
    ],
    whenNotToUse: [
      '조각 각도만으로 비교하게 두지 않아요.',
    ],
    accessibility: [
      '차트에는 소스에 접근 가능한 이름이 없어요. 범례나 툴팁으로 실제 값과 비율을 함께 보여요.',
    ],
    related: [
      { id: 'chart-bar', why: '항목이 많아 크기를 견줄 때' },
      { id: 'chart-radial', why: '목표 대비 달성률' },
    ],
    anatomy: [],
    properties: [
      {
        name: 'variant',
        title: 'Variant',
        description: '가운데를 비울지(도넛) 채울지(파이) 정해요.',
        display: 'grid',
        options: [
          { value: 'pie', note: '기본' },
          { value: 'donut', note: '가운데가 비어 다른 정보를 겹쳐 보일 여지가 생겨요' },
        ],
      },
      {
        name: 'showLegend',
        title: 'Show legend',
        description: '조각 옆에 범례를 보일지 정해요. 범례를 켜면 툴팁은 대신 생략돼요.',
        display: 'grid',
        options: [
          { value: 'off', note: '기본. 조각에 마우스를 올리면 툴팁으로 이름, 값을 봐요' },
          { value: 'on', note: '정적인 화면(인쇄, 캡처)에도 이름이 항상 보여야 할 때' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'angle-alone-not-enough',
        title: 'Angles alone',
        body: '조각 각도만으로 비교하게 두지 않아요. 사람 눈은 각도 차이를 정확히 못 읽어요. 항상 범례나 툴팁으로 실제 값, 비율을 함께 보여요.',
        do: ['범례나 툴팁으로 값과 비율을 함께 보여요'],
        dont: ['조각만 그려 두고 값을 어디서도 안 보이지 않아요'],
      },
    ],
    usage: [
      { id: 'browser-share', title: '브라우저 점유율', note: '도넛 + 범례로 항목별 비율을 보여요' },
    ],
    cases: [
      { id: 'plain-pie', title: '가운데를 채운 파이', note: '도넛의 빈 가운데가 필요 없을 때' },
    ],
    verified: true,
  },
  {
    id: 'chart-radar',
    name: 'Chart Radar',
    aliases: ['레이더 차트', '방사형 차트', 'radar chart'],
    category: 'chart',
    status: 'stable',
    addedIn: 'v0.18.0',
    changedIn: 'v0.32.0',
    purpose: '여러 축에 걸친 값을 한 도형으로 보여요. 역량, 평가 항목처럼 서로 다른 기준을 한눈에 비교할 때 써요.',
    whenToUse: [
      '역량, 평가 항목처럼 서로 다른 기준을 한 도형으로 견줄 때 써요.',
    ],
    whenNotToUse: [
      '축이 셋보다 적거나 여덟보다 많으면 쓰지 않아요.',
    ],
    accessibility: [
      '차트에는 소스에 접근 가능한 이름이 없어요. 축별 값은 글로도 보여요.',
    ],
    related: [
      { id: 'chart-bar', why: '기준 하나로 견줄 때' },
    ],
    anatomy: [],
    properties: [
      {
        name: 'gridType',
        title: 'Grid type',
        description: '배경 격자를 다각형으로 그릴지 원으로 그릴지 정해요.',
        display: 'grid',
        options: [
          { value: 'polygon', note: '기본. 축 개수만큼 각진 격자' },
          { value: 'circle', note: '동심원 격자, 값의 크기 비교가 더 직관적일 때' },
        ],
      },
      {
        name: 'showLegend',
        title: 'Show legend',
        description: '계열 이름을 범례로 보일지 정해요.',
        display: 'grid',
        options: [
          { value: 'off', note: '기본' },
          { value: 'on', note: '계열 이름을 범례로 보여요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'axis-count',
        title: 'Axis count',
        body: '축은 3~8개 사이가 읽기 좋아요. 축이 너무 적으면 도형의 뜻이 안 살고, 너무 많으면 라벨이 겹쳐요.',
        do: ['비교할 기준을 3~8개로 추려요'],
        dont: ['축을 열 개 넘게 욱여넣지 않아요'],
      },
    ],
    usage: [
      { id: 'skill-profile', title: '역량 비교', note: '단일 계열로 여러 항목의 점수를 한 도형으로 보여요' },
      { id: 'team-comparison', title: '플랫폼별 비교', note: '두 계열을 겹쳐 같은 기준으로 비교해요' },
    ],
    cases: [],
    verified: true,
  },
  {
    id: 'chart-radial',
    name: 'Chart Radial',
    aliases: ['방사형 막대', '원형 진행률', 'radial chart', 'radial bar'],
    category: 'chart',
    status: 'stable',
    addedIn: 'v0.18.0',
    changedIn: 'v0.32.0',
    purpose: '목표 대비 달성률이나 여러 항목의 합을 둥근 막대로 보여요.',
    whenToUse: [
      '목표 대비 달성률이나 여러 항목의 합을 둥근 막대로 보일 때 써요.',
    ],
    whenNotToUse: [
      '단일 계열과 다계열을 섞어 쓰지 않아요. 데이터 모양이 달라요.',
    ],
    accessibility: [
      '차트에는 소스에 접근 가능한 이름이 없어요. showLabel을 켜면 가운데에 값을 글자로 함께 보여요.',
    ],
    related: [
      { id: 'progress', why: '작업 진행률' },
      { id: 'chart-pie', why: '전체 대비 비율' },
    ],
    anatomy: [],
    properties: [
      {
        name: 'showLabel',
        title: 'Show label',
        description: '가운데에 합계 숫자를 보일지 정해요.',
        display: 'grid',
        options: [
          { value: 'off', note: '기본' },
          { value: 'on', note: '단일 계열일 때 가운데에 총합을 숫자로 보여요' },
        ],
      },
      {
        name: 'showLegend',
        title: 'Show legend',
        description: '계열 이름을 범례로 보일지 정해요.',
        display: 'grid',
        options: [
          { value: 'off', note: '기본' },
          { value: 'on', note: '계열 이름을 범례로 보여요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'two-data-shapes',
        title: 'Two data shapes',
        body: '단일 계열과 다계열은 데이터 모양이 달라요. 계열, 다계열 둘 다 data의 첫 행 하나만 읽어요(여러 행을 겹쳐 보이는 컴포넌트가 아니에요). 계열이 하나면 그 행의 값 하나를 percentMax(기본 100)를 만점으로 보는 백분율로 다뤄 링 하나를 채워요. 값이 이미 0~100 백분율이 아니면 percentMax를 그 값의 만점으로 넘겨요. 계열이 둘 이상이면 config의 각 시리즈 값을 그 행에서 읽어 겹겹이 쌓인 링이 돼요. 서로 다른 데이터 모양이니 섞어 쓰지 않아요.',
        do: [],
        dont: ['단일 계열용 데이터에 시리즈를 여러 개 얹어 다계열처럼 쓰지 않아요'],
      },
    ],
    usage: [
      { id: 'goal-progress', title: '목표 달성률', note: '단일 계열 + 가운데 라벨로 진행률을 보여요' },
    ],
    cases: [
      { id: 'stacked-total', title: '항목별 합계', note: '여러 항목이 쌓여 전체 합을 보여요' },
    ],
    verified: true,
  },
  {
    id: 'alert',
    name: 'Alert',
    aliases: ['경고', '배너', 'banner', 'notice', '안내'],
    category: 'feedback',
    status: 'stable',
    addedIn: 'v0.8.0',
    changedIn: 'v0.32.0',
    purpose: '화면에 머무르는 알림을 보여요. 잠깐 나타났다 사라져도 되면 Toast를 써요.',
    whenToUse: [
      '화면에 머물러야 하는 알림에 써요. 할 수 있는 일이 있으면 동작을 둬요.',
    ],
    whenNotToUse: [
      '잠깐 나타났다 사라져도 되면 Toast를 써요.',
      '한 화면에 여러 개를 쌓지 않아요.',
    ],
    accessibility: [
      'live prop이 role을 정해요. 급하면 role="alert", 아니면 role="status"로 읽혀요.',
      '색만으로 뜻을 전하지 않아요.',
    ],
    related: [
      { id: 'toast', why: '잠깐 알리고 사라질 때' },
      { id: 'empty-state', why: '보일 내용이 없을 때' },
    ],
    anatomy: [
      { part: 'icon', label: 'Icon', note: '첫 자식 아이콘. size-4 아이콘에 p-1 여백을 둔 24px 칸이에요. variant가 정하는 색을 그대로 물려받아요' },
      { part: 'title', label: 'Title', note: 'text-body-3-semibold. Alert가 내용 칸에 넣어 아이콘 오른쪽에 세로로 쌓아요' },
      { part: 'body', label: 'Body', note: 'AlertDescription. text-muted-foreground / text-body-3-regular. div라 번호 목록이나 점 목록도 담고, 목록 줄 사이는 2px이에요', optional: true },
      { part: 'action', label: 'Action', note: 'AlertAction 안의 Button. 오른쪽 끝에 서고, 칸이 좁으면 내용 아래 줄 오른쪽으로 내려가요', optional: true },
      { part: 'dismiss', label: 'Dismiss', note: 'AlertAction 안의 닫기 버튼. size-4 아이콘', optional: true },
    ],
    properties: [
      {
        name: 'variant',
        title: 'Variant',
        description: '상태의 뜻을 정해요. Badge와 같은 상태 색 체계를 써요.',
        display: 'row',
        options: [
          { value: 'info', note: '사용자의 행동과 무관한 사실. 점검 예정, 새 기능' },
          { value: 'success', note: '요청이 끝나고 더 할 일이 없음. 저장 완료' },
          { value: 'warning', note: '그대로 두면 문제가 됨. 만료 임박' },
          { value: 'destructive', note: '되돌릴 수 없거나 실패함. 삭제 불가, 오류' },
        ],
      },
      {
        name: 'layout',
        title: 'Layout',
        description: '본문과 동작을 함께 둘지 정해요.',
        display: 'row',
        options: [
          { value: 'title-only', note: '제목만으로 뜻이 통할 때' },
          { value: 'with-body', note: '기본. 제목 아래에 설명을 더해요' },
          { value: 'with-action', note: '사용자가 바로 할 수 있는 일이 있을 때. AlertAction으로 오른쪽 끝에 둬요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'alert-vs-toast',
        title: 'Alert vs toast',
        body: 'Alert와 Toast를 바꿔 쓰지 않아요. 화면에 계속 보여야 하면 Alert, 사용자가 놓쳐도 되는 일시적 알림이면 Toast예요.',
        do: ['화면에 머물러야 하는 정보에는 Alert를 써요', '잠깐 알리고 사라져도 되는 정보에는 Toast를 써요'],
        dont: ['사용자가 반드시 봐야 하는 정보를 Toast로 흘려보내지 않아요'],
      },
      {
        id: 'color-alone',
        title: 'Color alone',
        body: '색만으로 뜻을 전하지 않아요. 제목 문구가 구체적이어야 하고, 색은 그것을 강조할 뿐이에요.',
        do: ['제목에 무엇이 문제인지 구체적으로 적어요', '색과 아이콘, 문구를 함께 써요'],
        dont: ["'문제가 발생했습니다'처럼 색에만 기대는 막연한 제목을 쓰지 않아요"],
      },
      {
        id: 'include-action-when-actionable',
        title: 'Include action when actionable',
        body: '사용자가 할 수 있는 일이 있으면 동작을 둬요. 문제를 알리기만 하고 다음 걸음을 두지 않으면 사용자가 스스로 찾아야 해요. 동작은 AlertAction에 넣어요. Alert 안 어디에 적든 오른쪽 끝으로 가요.',
        do: ['해결할 수 있는 문제면 동작 버튼을 AlertAction에 넣어 함께 둬요'],
        dont: ['사용자가 할 수 있는 일이 있는데 동작 없이 알리기만 하지 않아요'],
      },
      {
        id: 'no-stacking',
        title: 'No stacking',
        body: '한 화면에 여러 개를 쌓지 않아요. 알림이 늘어설수록 어느 것부터 봐야 할지 알 수 없게 돼요.',
        do: ['가장 중요한 알림 하나만 남겨요'],
        dont: ['같은 화면에 Alert를 여러 개 쌓아두지 않아요'],
      },
      {
        id: 'live-announcement',
        title: 'Live announcement',
        body: "live prop이 role을 정해요. 기본값 'off'는 role을 두지 않고, 'assertive'는 alert 역할, 'polite'는 status 역할을 얹어요. Alert 대부분은 화면에 계속 머무르는 정적인 배너라 실시간 알림이 필요 없어요.",
        do: ["사용자의 행동 직후 결과를 즉시 알려야 할 때만 'assertive'나 'polite'를 켜요"],
        dont: ['권한 안내, 점검 공지처럼 계속 머무르는 배너에 live를 켜 스크린 리더의 흐름을 끊지 않아요'],
      },
    ],
    usage: [
      { id: 'save-result', title: '저장 결과', note: '성공했을 때 화면 위쪽에 보여요. live="assertive"로 즉시 알려요' },
      { id: 'permission-notice', title: '권한 안내', note: '해당 기능을 쓸 수 없는 이유를 알려요' },
      { id: 'expiry-notice', title: '만료 예고', note: '만료 전에 무엇을 해야 하는지 알려요' },
      { id: 'maintenance-notice', title: '점검 공지', note: '점검 시간과 영향 범위를 알려요' },
    ],
    cases: [
      { id: 'long-body', title: '본문이 긴 경우', note: '줄바꿈되고 제목과 왼쪽 정렬을 맞춰요' },
      {
        id: 'list-body',
        title: '설명에 목록이 든 경우',
        note: 'AlertDescription 안에 ol이나 ul을 그대로 둬요. 번호와 점이 서고 줄 사이는 14px 글자에 맞춰 좁아요',
      },
      {
        id: 'multiple-actions',
        title: '동작이 둘 이상인 경우',
        note: '주요 동작을 먼저 두고 나머지는 낮은 위계로 둬요',
      },
      { id: 'inside-list', title: '목록 안에 놓이는 경우', note: '항목마다 두지 않고 목록 위에 하나만 둬요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '아이콘과 텍스트가 줄바꿈되어도 정렬은 유지돼요' },
    ],
    verified: true,
  },
  {
    id: 'alert-dialog',
    name: 'Alert Dialog',
    aliases: ['경고 대화상자', '확인 대화상자', '삭제 확인', 'confirm', '확인창'],
    category: 'feedback',
    status: 'stable',
    addedIn: 'v0.12.0',
    changedIn: 'v0.32.0',
    purpose: '되돌릴 수 없는 동작을 실행하기 전에 취소와 실행 중 하나를 고르게 해요.',
    whenToUse: [
      '삭제처럼 되돌릴 수 없는 동작 전에 취소와 실행 중 하나를 고르게 할 때 써요.',
    ],
    whenNotToUse: [
      '되돌릴 수 있는 동작에는 쓰지 않아요.',
      '묻고 답하면 그만인 상호작용에는 Dialog를 써요.',
    ],
    accessibility: [
      '접근성 트리에서 alertdialog로 읽히고, 바깥을 눌러도 닫히지 않아요.',
      '나가는 길은 취소 버튼이고, 위험한 동작은 기본 포커스에 두지 않아요.',
    ],
    related: [
      { id: 'dialog', why: '잃을 것이 없을 때' },
      { id: 'button', why: '취소와 실행 버튼' },
      { id: 'toast', why: '되돌릴 수 있으면 되돌리기로' },
    ],
    anatomy: [
      {
        part: 'trigger',
        label: 'Trigger',
        note: '덮개 bg-black/50. 컨테이너 bg-background, 테두리, radius-lg, shadow-lg, z-overlay. 제목 text-heading-1-semibold, 본문 text-body-2-regular',
      },
    ],
    properties: [
      {
        name: 'variant',
        title: 'Variant',
        description: '되돌릴 수 없는 동작인지에 따라 실행 버튼의 색과 제목의 문구가 달라져요.',
        display: 'row',
        options: [
          { value: 'default', note: '되돌릴 수 있지만 한 번 물어야 하는 동작' },
          { value: 'destructive', note: '삭제처럼 되돌릴 수 없는 동작. 실행 버튼이 destructive 색을 써요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'distinguish-dialog',
        title: 'Distinguish from Dialog',
        body: '잃을 것이 있으면 Alert Dialog예요. 바깥을 눌러도 닫히지 않고, 나가는 길이 취소 하나뿐이에요.',
        do: ['되돌릴 수 없는 동작을 확인할 때 Alert Dialog를 써요'],
        dont: ['묻고 답하면 그만인 상호작용에 Alert Dialog를 쓰지 않아요(Dialog를 써요)'],
      },
      {
        id: 'paired-actions',
        title: 'Paired actions',
        body: '동작을 반드시 쌍으로 둬요. 취소와 실행 둘이에요. 닫기 X를 두지 않아요. X는 취소인지 그냥 닫기인지 말하지 않아요.',
        do: ['취소와 실행 버튼을 항상 함께 둬요'],
        dont: ['닫기 X 아이콘으로 나가는 길을 하나 더 만들지 않아요'],
      },
      {
        id: 'specific-title',
        title: 'Specific title',
        body: "제목에 무엇이 일어나는지 적어요. '정말 실행하시겠습니까'만으로는 무엇이 사라지는지 알 수 없어요.",
        do: ["'게시글 12건을 삭제하시겠습니까'처럼 대상과 개수를 제목에 밝혀요"],
        dont: ["'정말 실행하시겠습니까'처럼 대상 없이 묻지 않아요"],
      },
      {
        id: 'action-matches-trigger',
        title: 'Action label',
        body: '실행 버튼은 이 대화상자를 연 버튼과 같은 이름으로 써요. 누른 것은 이용권 지급인데 확인에서 지급하기를 누르면 같은 일인지 한 번 더 따져야 해요. 끝난 뒤의 Toast도 같은 행동을 같은 말로 알려요. 여럿에 거는 동작이면 제목에 개수를 적어요.',
        do: ["'이용권 지급'을 눌러 열었으면 실행 버튼도 '이용권 지급'으로 적어요"],
        dont: ["'이용권 지급'을 눌러 열었는데 실행 버튼은 '지급하기'로 적어요"],
      },
      {
        id: 'not-for-reversible',
        title: 'Not for reversible actions',
        body: '되돌릴 수 있는 동작에는 쓰지 않아요. 되돌릴 수 있으면 묻지 말고 실행한 뒤 Toast에 되돌리기를 둬요. 묻는 단계와 되돌리는 단계를 둘 다 두면 확인이 소음이 돼요.',
        do: ['되돌릴 수 있는 동작은 바로 실행하고 Toast로 되돌리기를 제공해요'],
        dont: ['되돌릴 수 있는 동작까지 Alert Dialog로 한 번 더 묻지 않아요'],
      },
      {
        id: 'behavior',
        title: 'Behavior',
        body: '누르면 화면 전체를 덮는 덮개와 가운데 컨테이너가 떠요. 컨테이너 안은 제목, 본문, 오른쪽 정렬된 취소와 실행 버튼 순서로 쌓이고, Dialog와 달리 닫기(X) 아이콘이 없어요. 나가는 길은 취소 버튼 하나예요. 바깥을 눌러도 닫히지 않고 접근성 트리에서 alertdialog로 읽혀요. 컨테이너가 화면 전체를 덮어 구조도 무대에 담을 수 없으므로, 나머지 부위는 Usage에서 실제로 눌러서 봐요.',
      },
    ],
    usage: [
      { id: 'delete-confirm', title: '삭제 확인', note: '무엇이 지워지는지 제목에 밝히고 destructive 색을 써요' },
      {
        id: 'discard-changes',
        title: '저장하지 않은 변경 버리기',
        note: '나가면 입력한 내용을 잃는다는 사실을 본문에 적어요',
      },
      { id: 'revoke-permission', title: '권한 회수', note: '누구의 어떤 권한이 사라지는지 제목에 밝혀요' },
      { id: 'bulk-confirm', title: '대량 작업 확인', note: '몇 건에 어떤 일이 일어나는지 본문에 적어요' },
    ],
    cases: [
      { id: 'irreversible', title: '되돌릴 수 없는 경우', note: '실행 버튼이 destructive 색을 쓰고 제목이 대상을 밝혀요' },
      { id: 'action-failed', title: '실행이 실패한 경우', note: '닫지 않고 다시 시도할 수 있게 둬요' },
      { id: 'long-body', title: '본문이 긴 경우', note: '컨테이너는 늘어나지 않고 본문 안에서 세로로 스크롤돼요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '가장자리에 여백을 두고 너비를 채워요' },
    ],
    verified: false,
  },
  {
    id: 'dialog',
    name: 'Dialog',
    aliases: ['모달', '팝업', 'modal', 'popup', '확인창'],
    category: 'feedback',
    status: 'stable',
    addedIn: 'v0.8.0',
    changedIn: 'v0.32.0',
    purpose: '흐름을 멈추고 확인이나 입력을 받아요.',
    whenToUse: [
      '흐름을 멈추고 확인이나 입력을 받을 때 써요.',
    ],
    whenNotToUse: [
      '되돌릴 수 없는 동작을 묻으면 Alert Dialog를 써요.',
      '목록을 곁에 둔 채 이어서 일하면 Sheet를 써요.',
    ],
    accessibility: [
      '포커스 가두기, Escape로 닫기, 제목 연결은 Radix Dialog가 맡아요. 제목을 감춰도 DialogTitle은 남겨요.',
      '바깥을 눌러 닫는 것은 잃을 것이 없을 때만 허용해요.',
    ],
    related: [
      { id: 'alert-dialog', why: '되돌릴 수 없는 동작' },
      { id: 'sheet', why: '작업 맥락을 곁에 둘 때' },
      { id: 'popover', why: '곁들여 보는 내용' },
    ],
    anatomy: [
      {
        part: 'trigger',
        label: 'Trigger',
        note: '덮개 bg-black/50. 컨테이너 bg-background, 테두리, radius-lg, shadow-lg, z-overlay. 제목 text-heading-1-semibold, 본문 text-body-2-regular',
      },
    ],
    /*
     * size는 DialogContent에만 붙는데 DialogContent는 Portal 안에서
     * 열려야만 DOM에 있다. Tooltip이 side를, Select·Dropdown Menu가
     * open·align을 뺀 것과 같은 이유로 properties에 두지 않는다 —
     * 닫힌 트리거는 size가 무엇이든 같아 보여 Properties의 세 칸이
     * 똑같은 버튼만 남긴다. size prop 자체는 컴포넌트에 그대로 있고,
     * sm·default·lg 세 값 모두 Usage에서 실제로 열어 확인한다
     * (짧은 입력·상세 미리보기·대량 작업 확인).
     */
    properties: [
      {
        name: 'variant',
        title: 'Variant',
        description: '되돌릴 수 없는 동작인지에 따라 실행 버튼의 색과 제목의 문구가 달라져요.',
        display: 'row',
        options: [
          { value: 'default', note: '확인이나 입력처럼 되돌릴 수 있는 동작' },
          { value: 'destructive', note: '삭제처럼 되돌릴 수 없는 동작. 실행 버튼이 destructive 색을 써요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'action-order',
        title: 'Action order',
        body: '오른쪽에 실행, 왼쪽에 취소를 둬요. 눈이 마지막에 닿는 자리에 지금 진행 중인 동작을 끝맺는 버튼을 놓아요.',
        do: ['실행 버튼을 오른쪽 끝에 둬요', '취소나 닫기는 그 왼쪽에 둬요'],
        dont: ['실행 버튼을 왼쪽에 두고 취소를 오른쪽에 두지 않아요'],
      },
      {
        id: 'destructive-title',
        title: 'Destructive title',
        body: "위험한 동작은 무엇이 지워지는지 제목에 적어요. '정말 삭제하시겠습니까'만으로는 무엇이 사라지는지 알 수 없어요.",
        do: ["'게시글 12건을 삭제하시겠습니까'처럼 대상을 제목에 밝혀요"],
        dont: ["'정말 삭제하시겠습니까'처럼 대상 없이 묻지 않아요"],
      },
      {
        id: 'outside-click',
        title: 'Outside click',
        body: '바깥을 눌러 닫는 것은 잃을 것이 없을 때만 허용해요. 입력 중인 폼이 있으면 실수로 닫혀 내용을 잃을 수 있어요.',
        do: ['확인만 하는 Dialog는 바깥 클릭으로 닫히게 둬요'],
        dont: ['입력 중인 폼이 있는 Dialog를 바깥 클릭 한 번으로 닫히게 두지 않아요'],
      },
      {
        id: 'behavior',
        title: 'Behavior',
        body: '누르면 화면 전체를 덮는 덮개와 가운데 컨테이너가 떠요. 컨테이너 안은 제목, 본문, 오른쪽 정렬된 동작 버튼 순서로 쌓이고, 오른쪽 위 모서리에 닫기(X) 아이콘이 늘 있어요. 컨테이너가 화면 전체를 덮어 구조도 무대에 담을 수 없으므로, 나머지 부위는 Usage에서 실제로 눌러서 봐요.',
      },
    ],
    usage: [
      { id: 'delete-confirm', title: '삭제 확인', note: '무엇이 지워지는지 제목에 밝히고 destructive 색을 써요' },
      { id: 'short-input', title: '짧은 입력', note: '필드 한둘만 있는 폼은 sm이나 default로 충분해요' },
      { id: 'detail-preview', title: '상세 미리보기', note: '목록을 벗어나지 않고 항목의 내용을 확인해요' },
      { id: 'bulk-confirm', title: '대량 작업 확인', note: '몇 건에 어떤 일이 일어나는지 본문에 적어요' },
    ],
    cases: [
      { id: 'long-body', title: '본문이 긴 경우', note: '컨테이너는 늘어나지 않고 본문 안에서 세로로 스크롤돼요' },
      {
        id: 'taller-than-screen',
        title: '화면보다 긴 경우',
        note: '컨테이너가 화면 높이에서 멈추고 컨테이너 전체가 세로로 스크롤돼요. 가로 스크롤은 생기지 않아요',
      },
      { id: 'form-inside', title: '안에 폼이 있는 경우', note: '바깥 클릭으로 닫히지 않고 취소 버튼으로만 닫혀요' },
      { id: 'stacked-dialogs', title: '겹쳐 열리는 경우', note: '안쪽 Dialog가 위에 쌓이고 닫으면 바깥 Dialog로 돌아가요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '가장자리에 여백을 두고 너비를 채워요' },
    ],
    verified: true,
  },
  {
    id: 'empty-state',
    name: 'Empty State',
    aliases: ['빈 상태', '빈 화면', '결과 없음', 'empty', 'no data', '데이터 없음'],
    category: 'feedback',
    status: 'stable',
    addedIn: 'v0.9.0',
    changedIn: 'v0.32.0',
    purpose:
      '표나 목록에 보일 내용이 없을 때 무엇이 없는지, 왜 없는지, 무엇을 할 수 있는지 안내해요. 아직 만든 것이 없는 것과 불러오지 못한 것을 variant로 구별해요.',
    whenToUse: [
      '표나 목록에 보일 내용이 없을 때 무엇이 없는지, 왜인지, 무엇을 할 수 있는지 알릴 때 써요.',
    ],
    whenNotToUse: [
      '비어 있는 것과 불러오지 못한 것을 같은 모양으로 두지 않아요. variant로 구별해요.',
    ],
    accessibility: [
      '첫 방문의 빈 상태는 경고 색이나 아이콘을 쓰지 않아요. 할 수 있는 일이 있으면 버튼으로 둬요.',
    ],
    related: [
      { id: 'alert', why: '화면에 머무는 알림' },
      { id: 'button', why: '다음 동작' },
    ],
    anatomy: [
      {
        part: 'container',
        label: 'Container',
        note: 'Icon, Title, Description, Action을 세로로 가운데 정렬해 담아요',
      },
      {
        part: 'icon',
        label: 'Icon',
        note: '어떤 아이콘을 넣을지는 호출하는 쪽이 정해요. variant는 색과 배경만 정해요',
      },
      { part: 'title', label: 'Title', note: '무엇이 없는지 한 줄로 적어요' },
      { part: 'description', label: 'Description', note: '왜 없는지와 무엇을 할 수 있는지 적어요' },
      {
        part: 'action',
        label: 'Action',
        note: '할 수 있는 일이 있을 때만 둬요',
        optional: true,
      },
    ],
    properties: [
      {
        name: 'variant',
        title: 'Variant',
        description: '상황에 따라 아이콘의 색과 배경을 정해요. 무엇이 다른지는 문구가 말해요.',
        display: 'grid',
        options: [
          { value: 'empty', note: '아직 만든 것이 없는 첫 방문의 빈 상태. 오류가 아니에요' },
          {
            value: 'no-results',
            note: "검색이나 필터 결과가 없는 경우. 'empty'와 같은 색을 써요. 둘 다 오류가 아니에요",
          },
          { value: 'error', note: '불러오기에 실패한 경우' },
          { value: 'no-permission', note: '권한이 없어 접근할 수 없는 경우' },
        ],
      },
      {
        name: 'size',
        title: 'Size',
        description: '표 안이나 카드 안처럼 자리가 좁은 곳에서는 compact를 써요.',
        display: 'row',
        options: [
          { value: 'default' },
          { value: 'compact', note: '아이콘이 작아지고 위아래 여백이 줘요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'distinguish-empty-error',
        title: 'Empty vs error',
        body: '비어 있는 것과 실패한 것을 구별해요. 아직 만든 것이 없는 것과 불러오지 못한 것은 사용자가 할 일이 달라요.',
        do: ["아직 없으면 'empty', 불러오지 못했으면 'error'를 써요"],
        dont: ['상황에 맞지 않는 variant로 실제로 일어난 일을 감추지 않아요'],
      },
      {
        id: 'action-when-possible',
        title: 'Next action',
        body: '할 수 있는 일이 있으면 동작을 둬요. 필터를 지우거나, 새로 만들거나, 다시 시도하는 것이에요. 없다면 두지 않아요.',
        do: ['사용자가 실제로 할 수 있는 일만 Action으로 둬요'],
        dont: ['할 수 있는 일이 없는데도 누를 것을 남겨 두지 않아요'],
      },
      {
        id: 'first-visit-not-error',
        title: 'First visit',
        body: '첫 방문의 빈 상태는 안내이지 오류가 아니에요. 경고 색을 쓰지 않고 무엇을 할 수 있는지 알려요.',
        do: ["첫 방문의 빈 상태는 'empty'의 무채색을 써요"],
        dont: ['아직 아무 일도 일어나지 않은 상태에 경고, 오류 색을 쓰지 않아요'],
      },
      {
        id: 'writing-order',
        title: 'Writing order',
        body: "무엇이, 왜, 무엇을 할 수 있는지 순서로 적어요. Foundations의 Writing이 정한 순서예요.",
        do: ['무엇이 없는지를 Title에, 왜와 무엇을 할 수 있는지를 Description에 순서대로 적어요'],
        dont: ['할 일부터 적고 무엇이 없는지를 뒤에 붙이지 않아요'],
      },
    ],
    usage: [
      { id: 'empty-table', title: '표에 행이 없을 때', note: '데이터가 아직 없는 표에서 빈 행 대신 이 상태를 보여요' },
      {
        id: 'no-search-results',
        title: '검색 결과가 없을 때',
        note: '검색어나 필터에 맞는 결과가 없을 때 다른 조건을 시도하도록 안내해요',
      },
      { id: 'permission-wall', title: '권한이 없을 때', note: '접근 권한이 없는 화면에서 무엇을 요청해야 하는지 안내해요' },
      {
        id: 'load-failed',
        title: '불러오기에 실패했을 때',
        note: '네트워크나 서버 오류로 데이터를 불러오지 못했을 때 다시 시도하도록 안내해요',
      },
    ],
    cases: [
      { id: 'no-action', title: '동작이 없는 경우', note: '사용자가 할 수 있는 일이 없으면 Action을 두지 않아요' },
      { id: 'in-table', title: '표 안에 놓이는 경우', note: '표 안에서는 size를 compact로 두어 자리를 줄여요' },
      { id: 'two-actions', title: '동작이 둘인 경우', note: '주된 동작과 대안이 되는 동작을 나란히 둬요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '폭이 좁아져도 Description은 줄바꿈되어 읽혀요' },
    ],
    verified: false,
  },
  {
    id: 'popover',
    name: 'Popover',
    aliases: ['팝오버', '팝업', '플로팅 패널', 'popover'],
    category: 'feedback',
    status: 'stable',
    addedIn: 'v0.10.0',
    changedIn: 'v0.32.0',
    purpose: '트리거를 누르면 그 곁에 곁들여 보는 내용을 띄워요.',
    whenToUse: [
      '트리거 곁에 곁들여 보는 내용이나 필터처럼 누를 것이 있는 표면을 띄울 때 써요.',
    ],
    whenNotToUse: [
      '하던 일을 멈추고 답해야 하면 Dialog를 써요.',
      '안에 누를 것이 없고 짧은 설명이면 Tooltip을 써요.',
    ],
    accessibility: [
      '열린 표면은 role="dialog"이고 aria-labelledby나 aria-label로 이름을 받아요.',
      'modal이 아니라 열려 있어도 바깥이 그대로 눌려요.',
    ],
    related: [
      { id: 'dialog', why: '흐름을 멈출 때' },
      { id: 'tooltip', why: '짧은 설명만 보일 때' },
      { id: 'combobox', why: 'Popover 위에 선 검색 선택' },
    ],
    anatomy: [
      {
        part: 'trigger',
        label: 'Trigger',
        note: '내용은 bg-popover, text-popover-foreground, 테두리, radius-md, shadow-md, z-popover',
      },
    ],
    /*
     * 열린 표면은 트리거의 변형이 아니라 다른 표면이다. 포털된 고정
     * 위치 요소는 행 높이에 계산되지 않아 격자의 아래 칸을 덮는다 —
     * Tooltip에서 이미 같은 결론에 이르렀다. properties를 빈 배열로
     * 두면 ComponentPage가 절을 그리지 않는다.
     */
    properties: [],
    guidelines: [
      {
        id: 'dialog-vs-popover',
        title: 'Dialog vs Popover',
        body: '하던 일을 멈추고 답해야 하면 Dialog를 쓰고, 곁들여 보는 것이면 Popover를 써요.',
        do: ['필터, 짧은 설명처럼 곁들여 보는 내용에는 Popover를 써요'],
        dont: ['삭제 확인처럼 하던 일을 멈추고 답해야 하는 내용을 Popover에 담지 않아요'],
      },
      {
        id: 'tooltip-vs-popover',
        title: 'Tooltip vs Popover',
        body: '안에 누를 수 있는 것이 하나라도 있으면 Popover를 써요. Tooltip은 마우스를 치우면 사라지므로 누를 수 없어요.',
        do: ['버튼이나 링크처럼 누를 수 있는 것이 있으면 Popover를 써요'],
        dont: ['누를 수 있는 것을 Tooltip 안에 넣지 않아요'],
      },
      {
        id: 'no-nested-popover',
        title: 'No nested popovers',
        body: 'Popover 안에서 또 Popover를 열지 않아요. 어느 것을 닫아야 뒤로 가는지 알 수 없게 돼요.',
        do: ['Popover 하나로 끝나는 내용만 담아요'],
        dont: ['Popover 안에서 또 다른 Popover를 열지 않아요'],
      },
      {
        id: 'edge-reposition',
        title: 'Reposition at screen edges',
        body: '화면 가장자리에서는 잘리기 전에 반대편으로 뒤집혀요. Radix가 맡는 일이므로 collisionPadding만 정해요.',
        do: ['뷰포트 가장자리에서 자동으로 뒤집히도록 그대로 둬요'],
        dont: ['위치를 고정값으로 강제해 뒤집힘을 막지 않아요'],
      },
      {
        id: 'name-the-surface',
        title: 'Name the surface',
        body: '열린 표면은 role="dialog"이에요. 이름이 없으면 스크린 리더가 이름 없는 대화상자로 읽으므로 표면마다 이름을 달아요.',
        do: [
          '표면 안에 제목이 있으면 그 제목의 id를 PopoverContent의 aria-labelledby로 이어요',
          '제목이 없으면 안에 무엇이 들었는지 밝히는 aria-label을 달아요',
        ],
        dont: ['PopoverContent를 이름 없이 두지 않아요'],
      },
      {
        id: 'behavior',
        title: 'Behavior',
        body: '누르면 트리거 곁에 내용이 떠요. 트리거에서 sideOffset만큼 떨어지고, collisionPadding만큼 화면 가장자리를 남긴 채 반대편으로 뒤집혀요. 안은 Header(선택), Body, Footer(선택) 순서로 쌓여요. Radix가 이 표면을 document.body로 포털해 구조도 무대에 담을 수 없어서, Trigger 하나만 부위로 남기고 열린 표면은 Usage와 Cases에서 실제로 눌러서 봐요. modal이 아니라 열려 있어도 바깥의 위 바와 버튼이 그대로 눌려요.',
      },
    ],
    usage: [
      { id: 'filter-group', title: '필터 묶음', note: '여러 조건을 한 자리에 묶어 골라요' },
      { id: 'date-picker', title: '날짜 선택', note: '입력 곁에 자주 쓰는 날짜를 곁들여요' },
      { id: 'item-search', title: '항목 검색', note: '입력하며 찾고 목록에서 골라요' },
      { id: 'short-description-with-link', title: '짧은 설명과 링크', note: '몇 문장과 이어지는 링크를 함께 보여요' },
    ],
    cases: [
      { id: 'screen-edge', title: '화면 가장자리', note: '자리가 없으면 반대쪽으로 자동으로 뒤집혀요' },
      { id: 'long-content', title: '내용이 긴 경우', note: '세로로 넘치면 Content 안에서만 스크롤돼요' },
      { id: 'with-form', title: '안에 폼이 있는 경우', note: '입력을 마치기 전에는 바깥을 눌러도 값이 남아요' },
      { id: 'narrow-screen', title: '좁은 화면', note: 'collisionPadding만큼 여백을 남기고 폭이 줄어들어요' },
    ],
    verified: false,
  },
  {
    id: 'progress',
    name: 'Progress',
    aliases: ['진행률', '프로그레스', '진행 바', 'progress bar', '로딩 바'],
    category: 'feedback',
    status: 'stable',
    addedIn: 'v0.9.0',
    changedIn: 'v0.32.0',
    purpose:
      '작업이 얼마나 끝났는지 막대 길이로 보여요. Radix의 Progress를 감싸 role="progressbar"와 aria-valuenow를 맡기고, Indicator는 width 대신 translateX로 값만큼만 보이게 밀어요.',
    whenToUse: [
      '작업이 얼마나 끝났는지 알 때 막대 길이로 보일 때 써요.',
    ],
    whenNotToUse: [
      '끝을 모르면 Spinner를 써요.',
      '되돌아가는 진행에는 쓰지 않아요.',
    ],
    accessibility: [
      'Radix가 role="progressbar"와 aria-valuenow를 맡아요.',
      '숫자를 함께 보이고, 실패는 색만으로 알리지 않아요.',
    ],
    related: [
      { id: 'spinner', why: '끝을 모를 때' },
      { id: 'steps', why: '단계로 나뉜 흐름' },
      { id: 'file-upload', why: '파일 올리기 진행률' },
    ],
    anatomy: [
      { part: 'track', label: 'Track', note: '전체 길이를 나타내는 바탕. 늘 bg-muted예요' },
      {
        part: 'indicator',
        label: 'Indicator',
        note: '진행한 만큼 채우는 막대. variant가 배경색을 정해요',
      },
      { part: 'label', label: 'Label', note: '무엇의 진행인지 알리는 이름', optional: true },
      { part: 'value', label: 'Value', note: '진행률을 숫자로 보여요', optional: true },
    ],
    properties: [
      {
        name: 'variant',
        title: 'Variant',
        description: 'Indicator의 배경색을 정해요. Track은 늘 bg-muted예요.',
        display: 'row',
        options: [
          { value: 'default', note: '기본. 중립적인 진행' },
          { value: 'success', note: '성공적으로 끝난 진행' },
          { value: 'warning', note: '주의가 필요한 진행' },
          { value: 'destructive', note: '실패한 진행' },
        ],
      },
      {
        name: 'size',
        title: 'Size',
        description: '막대의 두께를 정해요.',
        display: 'row',
        options: [
          { value: 'sm', note: '표 행, 카드 안처럼 조밀한 자리' },
          { value: 'default', note: '기본' },
        ],
      },
      {
        name: 'state',
        title: 'State',
        description: '값을 아는지 모르는지를 나타내요.',
        display: 'grid',
        options: [
          { value: 'determinate', note: 'value를 주어 진행률만큼 막대가 차요' },
          {
            value: 'indeterminate',
            note: "value를 주지 않은 상태. Radix가 data-state='indeterminate'를 달아 좁힌 막대가 좌우로 오가요",
          },
        ],
      },
    ],
    guidelines: [
      {
        id: 'give-value-when-known',
        title: 'Known progress',
        body: '끝을 알 수 있으면 값을 줘요. 남은 양을 아는데도 indeterminate로 두면 기다리는 사람이 얼마나 남았는지 짐작할 수 없어요.',
        do: ['남은 양을 알면 value를 주어 determinate로 보여요'],
        dont: ['끝을 알 수 있는데도 indeterminate로 남겨 두지 않아요'],
      },
      {
        id: 'show-number-with-bar',
        title: 'Number with bar',
        body: '숫자를 함께 보여요. 막대 길이만으로는 87%인지 92%인지 읽히지 않아요.',
        do: ['막대 옆이나 위에 Value로 숫자를 함께 보여요'],
        dont: ['막대 길이만으로 정확한 값을 짐작하게 두지 않아요'],
      },
      {
        id: 'dont-signal-failure-by-color-alone',
        title: 'Failure beyond color',
        body: '색만으로 실패를 알리지 않아요. 빨간 막대 옆에 무엇이 실패했는지 문구를 달아요.',
        do: ['destructive 막대 옆에 무엇이 실패했는지 문구를 함께 둬요'],
        dont: ['색만 바꾸고 실패 사유를 문구로 남기지 않아요'],
      },
      {
        id: 'no-regression',
        title: 'No going back',
        body: '되돌아가지 않아요. 값이 줄어들면 진행이 아니라 오작동으로 읽혀요. 다시 시작한다면 0부터 새로 그려요.',
        do: ['값은 앞으로만 나아가게 해요', '다시 시작할 때는 0부터 새 Progress로 그려요'],
        dont: ['값을 줄여 뒤로 가는 모습을 보이지 않아요'],
      },
    ],
    usage: [
      { id: 'file-upload', title: '파일 업로드', note: '업로드가 끝날 때까지 남은 양을 보여요' },
      {
        id: 'bulk-job-progress',
        title: '대량 작업 진행',
        note: '여러 건을 한 번에 처리하는 동안 진행률을 보여요',
      },
      {
        id: 'usage-against-limit',
        title: '한도 대비 사용량',
        note: '전체 한도에서 지금까지 쓴 양을 보여요',
      },
      {
        id: 'multi-step-progress',
        title: '여러 단계의 진척',
        note: '단계별 이름 없이 전체 진행률만 하나의 수치로 보여요',
      },
    ],
    cases: [
      {
        id: 'zero-and-hundred',
        title: '0%와 100%',
        note: '시작과 끝에서도 막대와 값이 자연스럽게 보여요',
      },
      {
        id: 'unknown-value',
        title: '값을 알 수 없는 경우',
        note: 'value 없이 indeterminate로 두어 진행 중임만 알려요',
      },
      {
        id: 'failed',
        title: '실패한 경우',
        note: 'destructive variant로 바꾸고 실패 사유를 문구로 덧붙여요',
      },
      { id: 'narrow-width', title: '아주 좁은 폭', note: '폭이 좁아도 막대와 값이 겹치지 않아요' },
    ],
    verified: false,
  },
  {
    id: 'sheet',
    name: 'Sheet',
    aliases: ['시트', '사이드 패널', '드로어', 'drawer', 'side panel', '슬라이드 패널'],
    category: 'feedback',
    status: 'stable',
    addedIn: 'v0.12.0',
    changedIn: 'v0.32.0',
    purpose: 'Radix의 Dialog를 감싸 가장자리에 붙여요. 목록이나 작업 맥락을 곁에 둔 채 이어서 일할 때 써요.',
    whenToUse: [
      '목록이나 작업 맥락을 곁에 둔 채 가장자리에서 이어서 일할 때 써요.',
    ],
    whenNotToUse: [
      '묻고 답하고 원래 자리로 돌아가면 Dialog를 써요.',
      'Sheet 위에 Sheet를 열지 않아요.',
    ],
    accessibility: [
      '포커스 가두기와 Escape로 닫기는 Radix Dialog가 맡아요.',
      '안에 입력 중인 폼이 있으면 바깥 클릭으로 닫지 않아요.',
    ],
    related: [
      { id: 'dialog', why: '묻고 답하고 돌아올 때' },
      { id: 'app-shell', why: '좁은 화면의 메뉴 서랍' },
    ],
    anatomy: [
      {
        part: 'trigger',
        label: 'Trigger',
        note: '덮개 bg-black/50. 컨테이너 bg-background, 테두리, shadow-lg, z-overlay. 제목 text-heading-1-semibold, 본문 text-body-2-regular',
      },
    ],
    /*
     * side의 네 값도 size의 세 값도 닫힌 트리거에서는 완전히 같아
     * 보인다 — Dialog가 size를 축에서 뺀 것과 같은 이유로 격자의
     * 칸마다 똑같은 버튼만 남는다. properties를 빈 배열로 두면
     * ComponentPage가 이 절을 그리지 않는다. side·size prop 자체는
     * 컴포넌트에 그대로 있고, 네 방향과 세 크기 모두 Usage와
     * Cases에서 실제로 열어 확인한다.
     */
    properties: [],
    guidelines: [
      {
        id: 'distinguish-dialog',
        title: 'Distinguish from Dialog',
        body: '묻고 답하고 원래 자리로 돌아가면 Dialog예요. 목록을 곁에 둔 채로 이어서 일하면 Sheet예요.',
        do: ['목록이나 작업 맥락을 유지한 채 이어서 편집할 때 Sheet를 써요'],
        dont: ['묻고 답하면 원래 화면으로 돌아가는 상호작용에 Sheet를 쓰지 않아요(Dialog를 써요)'],
      },
      {
        id: 'consistent-side',
        title: 'Give the side meaning',
        body: '한 제품 안에서 방향에 뜻을 줘요. 편집은 오른쪽, 이동은 왼쪽처럼 미리 정해요. 화면마다 방향이 바뀌면 어디서 나올지 예측할 수 없어요.',
        do: ['같은 제품 안에서는 뜻이 같은 동작을 늘 같은 방향에 열어요'],
        dont: ['같은 동작을 화면마다 다른 방향에서 열지 않아요'],
      },
      {
        id: 'no-nested-sheet',
        title: 'No nested sheets',
        body: 'Sheet 위에 Sheet를 열지 않아요. 어느 것을 닫아야 뒤로 가는지 알 수 없게 돼요. Popover에서 이미 같은 결론에 이르렀어요.',
        do: ['Sheet 안에서 확인이 더 필요하면 Dialog를 그 위에 열어요'],
        dont: ['Sheet 위에 또 다른 Sheet를 쌓지 않아요'],
      },
      {
        id: 'outside-click',
        title: 'Outside click',
        body: '안에 입력 중인 폼이 있으면 바깥 클릭으로 닫지 않아요. Dialog의 outside-click 지침이 그대로 적용돼요.',
        do: ['확인만 하는 Sheet는 바깥 클릭으로 닫히게 둬요'],
        dont: ['입력 중인 폼이 있는 Sheet를 바깥 클릭 한 번으로 닫히게 두지 않아요'],
      },
      {
        id: 'pin-header-footer',
        title: 'Pin header and footer',
        body: '머리와 발을 고정하고 본문만 굴려요. 내용이 세로로 길면 제목과 동작 버튼이 늘 보여야 해요. 본문에 Scroll Area를 써요.',
        do: ['제목과 동작 버튼을 고정하고 본문만 세로로 스크롤되게 해요'],
        dont: ['본문이 길어질 때 컨테이너 전체가 늘어나 제목이나 버튼이 화면 밖으로 밀려나게 두지 않아요'],
      },
      {
        id: 'behavior',
        title: 'Behavior',
        body: '누르면 화면을 덮는 덮개와 side가 정한 가장자리에 붙는 컨테이너가 떠요. 좌우에서 열리면 세로 전체를, 위아래에서 열리면 가로 전체를 채우고, 반대쪽 치수만 size가 정한 max-w나 max-h로 막아요. 안은 Header, 스크롤되는 Body, 오른쪽 정렬된 동작 버튼이 있는 Footer 순서로 쌓이고, 오른쪽 위 모서리에 닫기(X) 아이콘이 늘 있어요. 컨테이너가 화면 가장자리에 붙어 구조도 무대에 담을 수 없으므로, 나머지 부위는 Usage에서 실제로 눌러서 봐요.',
      },
    ],
    usage: [
      { id: 'filter-panel', title: '필터 패널', note: '목록을 곁에 둔 채 여러 조건을 고르고 바로 적용해요' },
      { id: 'detail-edit', title: '상세 편집', note: '필드가 많은 편집 폼은 lg 크기로 넉넉하게 열어요' },
      { id: 'narrow-nav', title: '좁은 화면의 내비게이션', note: '좁은 화면에서 메뉴를 왼쪽에서 끌어내요' },
      { id: 'activity-log', title: '활동 기록', note: '지금 화면 아래에서 최근 활동을 시간순으로 보여요' },
    ],
    cases: [
      { id: 'long-body', title: '본문이 긴 경우', note: '머리와 발은 고정되고 본문만 안에서 세로로 스크롤돼요' },
      { id: 'form-inside', title: '안에 폼이 있는 경우', note: '바깥 클릭으로 닫히지 않고 취소 버튼으로만 닫혀요' },
      { id: 'top-bottom', title: '위, 아래에서 여는 경우', note: '좌우와 달리 폭이 아니라 높이가 size로 제한돼요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '가장자리에 여백을 두고 너비를 채워요' },
    ],
    verified: false,
  },
  {
    id: 'skeleton',
    name: 'Skeleton',
    aliases: ['스켈레톤', '로딩', '플레이스홀더', 'loading', 'placeholder'],
    category: 'feedback',
    status: 'stable',
    addedIn: 'v0.9.0',
    changedIn: 'v0.32.0',
    purpose:
      '아직 도착하지 않은 내용의 자리를 실제 모양에 가까운 뼈대로 채워요. 뼈대 자체는 aria-hidden이고, 불러오는 중이라는 사실은 role="status" 문구가 따로 알려요.',
    whenToUse: [
      '아직 도착하지 않은 내용의 자리를 실제 모양에 가까운 뼈대로 채울 때 써요.',
    ],
    whenNotToUse: [
      '짧게 끝나는 불러오기에는 쓰지 않아요.',
      'Spinner와 한 화면에 섞지 않아요.',
    ],
    accessibility: [
      '뼈대는 aria-hidden이고, 불러오는 중이라는 사실은 role="status" 문구가 알려요.',
    ],
    related: [
      { id: 'spinner', why: '모양을 모를 때' },
      { id: 'progress', why: '진행률을 알 때' },
    ],
    anatomy: [],
    properties: [
      {
        name: 'shape',
        title: 'Shape',
        description: '뼈대가 흉내 낼 실제 내용의 모양을 정해요.',
        display: 'row',
        options: [{ value: 'text' }, { value: 'title' }, { value: 'block' }, { value: 'circle' }],
      },
    ],
    guidelines: [
      {
        id: 'match-real-content',
        title: 'Content shape',
        body: '실제 내용의 모양을 닮게 만들어요. 뼈대가 실제와 다르면 내용이 도착하는 순간 화면이 튀어요. 줄 수와 폭을 맞춰요.',
        do: ['실제 내용의 줄 수와 폭에 맞춰 뼈대를 그려요'],
        dont: ['실제 내용과 다른 모양의 뼈대를 두어 내용이 도착할 때 화면을 튀게 하지 않아요'],
      },
      {
        id: 'not-for-brief-loads',
        title: 'Brief loads',
        body: '짧게 끝나는 것에는 쓰지 않아요. 곧 사라질 뼈대는 깜빡임으로만 보여요.',
        do: ['오래 걸리는 로딩에만 뼈대를 써요'],
        dont: ['금방 끝나는 로딩에 뼈대를 두어 깜빡임만 남기지 않아요'],
      },
      {
        id: 'no-mixing-with-spinner',
        title: 'Skeleton with Spinner',
        body: '뼈대와 Spinner를 한 화면에 섞지 않아요. 무엇을 기다리는지 두 가지로 말하면 둘 다 흐려져요.',
        do: ['한 화면에는 뼈대나 Spinner 중 하나만 써요'],
        dont: ['뼈대와 Spinner를 한 화면에 함께 쓰지 않아요'],
      },
      {
        id: 'announce-via-text',
        title: 'Screen reader text',
        body: '스크린 리더에는 문구로 알려요. 뼈대 자체는 aria-hidden이고, 상태는 문구가 전해요.',
        do: ["role='status'를 가진 문구로 불러오는 중임을 알려요"],
        dont: ['불러오는 중이라는 사실을 문구 없이 뼈대만으로 전하려 하지 않아요'],
      },
    ],
    usage: [
      { id: 'table-row', title: '표의 행', note: '표가 아직 불러오지 않았을 때 행 모양의 뼈대를 반복해 보여요' },
      { id: 'card-list', title: '카드 목록', note: '카드 여러 장이 함께 불러올 때 카드 모양의 뼈대를 나열해요' },
      {
        id: 'detail-basic-info',
        title: '상세 화면의 기본 정보',
        note: '상세 화면 상단의 제목과 본문 자리를 뼈대로 채워요',
      },
      {
        id: 'avatar-with-name',
        title: 'Avatar와 이름',
        note: 'Avatar와 이름 두 줄이 함께 불러오는 자리를 뼈대로 채워요',
      },
    ],
    cases: [
      {
        id: 'shorter-or-longer-content',
        title: '실제 내용보다 짧거나 긴 경우',
        note: '뼈대 폭보다 실제 내용이 짧거나 길면 도착하는 순간 폭이 다시 잡혀요',
      },
      { id: 'partial-arrival', title: '일부만 도착한 경우', note: '일부 항목만 먼저 도착하면 나머지 자리만 뼈대로 남아요' },
      { id: 'repeat-count', title: '반복 횟수를 정하는 경우', note: '반복 횟수는 배열에서 파생하고 손으로 적지 않아요' },
      {
        id: 'surface',
        title: '놓이는 표면이 다른 경우',
        note: 'bg-muted 채움이라 놓이는 표면의 명도가 다를 때만 도형으로 읽혀요',
      },
    ],
    verified: false,
  },
  {
    id: 'spinner',
    name: 'Spinner',
    aliases: ['스피너', '로딩 아이콘', 'loading spinner', 'loader'],
    category: 'feedback',
    status: 'stable',
    addedIn: 'v0.24.0',
    changedIn: 'v0.32.0',
    purpose:
      '지금 무언가 처리되고 있다는 사실만 알려요. 얼마나 남았는지는 몰라요. 퍼센트를 알면 Progress, 도착할 내용의 모양을 알면 Skeleton을 대신 써요.',
    whenToUse: [
      '무언가 처리되고 있다는 사실만 알릴 때 써요.',
    ],
    whenNotToUse: [
      '진행률을 알면 Progress를, 도착할 내용의 모양을 알면 Skeleton을 써요.',
    ],
    accessibility: [
      'role="status"와 aria-label로 읽히고, 문구 없이 혼자 두지 않아요.',
    ],
    related: [
      { id: 'progress', why: '진행률을 알 때' },
      { id: 'skeleton', why: '모양을 알 때' },
      { id: 'switch', why: '반영을 기다리는 손잡이' },
    ],
    anatomy: [],
    properties: [
      {
        name: 'size',
        title: 'Size',
        description: '놓이는 자리에 맞춰 크기를 골라요.',
        display: 'row',
        options: [{ value: 'sm' }, { value: 'default' }, { value: 'lg' }],
      },
    ],
    guidelines: [
      {
        id: 'pair-with-text',
        title: 'Paired text',
        body: '문구 없이 혼자 두지 않아요. Spinner만으로는 무엇을 기다리는지 알 수 없어요.',
        do: ['옆이나 안에 상태를 설명하는 문구를 둬요'],
        dont: ['Spinner 하나만 화면에 덩그러니 두지 않아요'],
      },
      {
        id: 'progress-or-skeleton-for-long-waits',
        title: 'Long waits',
        body: '오래 걸리거나 진행률을 아는 경우는 다른 컴포넌트를 써요. Spinner는 "일하는 중"만 말할 뿐 "얼마나 남았는지"는 말하지 못해요.',
        do: ['퍼센트를 알면 Progress를, 도착할 내용의 모양을 알면 Skeleton을 써요'],
        dont: ['오래 걸리는 로딩에 Spinner만 남겨 두지 않아요'],
      },
      {
        id: 'size-matches-context',
        title: 'Size and context',
        body: '놓이는 자리에 맞는 크기를 써요. 문맥보다 크거나 작으면 눈에 먼저 걸려요.',
        do: ['인라인은 sm, 버튼, 단독은 default, 전체 화면은 lg를 써요'],
        dont: ['자리와 안 맞는 크기를 그대로 쓰지 않아요'],
      },
      {
        id: 'inherit-color',
        title: 'Inherited color',
        body: '색은 스스로 정하지 않아요. currentColor라 부모의 글자색을 그대로 물려받아요.',
        do: ['부모의 글자색을 그대로 물려받게 둬요'],
        dont: ['문맥과 안 맞는 고정 색을 직접 입히지 않아요'],
      },
    ],
    usage: [
      { id: 'button-loading', title: '버튼 안', note: '제출 중인 버튼에서 라벨 앞에 Spinner를 둬요' },
      { id: 'table-cell-loading', title: '표 셀 안', note: '행 일부 값이 비동기로 채워질 때 그 칸에만 Spinner를 둬요' },
      { id: 'full-page-loading', title: '전체 화면 로딩', note: '화면 전체가 아직 없을 때 가운데에 큰 Spinner와 문구를 둬요' },
    ],
    cases: [
      { id: 'icon-only-button', title: '아이콘 버튼 안', note: '라벨이 없는 아이콘 버튼은 아이콘 자체가 Spinner로 바뀌어요' },
      {
        id: 'on-colored-background',
        title: '색 있는 배경 위',
        note: 'currentColor라 Primary 버튼처럼 배경이 있는 곳에서도 글자색을 그대로 따라가요',
      },
      { id: 'inline-with-text', title: '문구와 나란히', note: '문구 왼쪽에 작게 두어 대기 중임을 알려요' },
    ],
    verified: false,
  },
  {
    id: 'toast',
    name: 'Toast',
    aliases: ['토스트', '스낵바', 'snackbar', '알림', 'notification'],
    category: 'feedback',
    status: 'stable',
    addedIn: 'v0.8.0',
    changedIn: 'v0.32.0',
    purpose: '잠깐 나타났다 사라지는 알림을 보여요. 화면에 계속 남아야 하면 Alert를 써요.',
    whenToUse: [
      '저장 완료처럼 잠깐 알리고 사라져도 되는 결과에 써요. 되돌리기를 줄 때만 동작을 둬요.',
    ],
    whenNotToUse: [
      '놓치면 안 되는 정보에는 쓰지 않아요. 화면에 남아야 하면 Alert를 써요.',
    ],
    accessibility: [
      'type이 foreground면 화면 읽기 프로그램이 바로 읽어요.',
      '읽는 데 필요한 시간(기본 5초)을 줘요.',
    ],
    related: [
      { id: 'alert', why: '화면에 남아야 할 때' },
      { id: 'alert-dialog', why: '실행 전에 확인을 받을 때' },
    ],
    anatomy: [
      {
        part: 'container',
        label: 'Container',
        note: 'bg-popover, 테두리, radius-md, z-toast. variant마다 테두리와 배경 색조가 다르고 아이콘은 없어요',
      },
      { part: 'message', label: 'Message', note: 'text-body-2-regular. 한두 줄 안에서 끝나는 짧은 문장' },
      {
        part: 'action',
        label: 'Action',
        note: '되돌리기처럼 즉시 실행할 수 있는 동작 하나. 밑줄로 나타내요',
        optional: true,
      },
      { part: 'close', label: 'Close', note: '항상 있는 닫기 버튼. size-7 버튼 안의 size-4 아이콘' },
    ],
    properties: [
      {
        name: 'variant',
        title: 'Variant',
        description: '상태의 뜻을 정해요. Badge, Alert와 같은 상태 색 체계를 쓰되 아이콘은 두지 않아요.',
        display: 'row',
        options: [
          { value: 'default', note: '중립적인 안내. 복사 완료, 백그라운드 작업 종료' },
          { value: 'success', note: '요청이 성공적으로 끝남. 저장 완료' },
          { value: 'destructive', note: '실패했거나 되돌릴 수 없는 결과' },
        ],
      },
      {
        name: 'layout',
        title: 'Layout',
        description: '되돌리기 같은 동작을 함께 둘지 정해요.',
        display: 'row',
        options: [
          { value: 'message-only', note: '기본. 알리기만 하고 끝나요' },
          { value: 'with-action', note: '되돌리기를 제공할 때만 써요' },
        ],
      },
    ],
    guidelines: [
      {
        id: 'reading-time',
        title: 'Reading time',
        body: '읽는 데 필요한 시간을 줘요. 뜨자마자 사라지면 무슨 일이 있었는지 알 수 없어요.',
        do: ['한두 줄 안에서 끝나는 짧은 문장만 담아요', '되돌리기가 있으면 누를 시간까지 감안해요'],
        dont: ['한 화면에 여러 Toast를 동시에 띄워 읽을 시간을 서로 빼앗지 않아요'],
      },
      {
        id: 'not-for-critical',
        title: 'Not for critical information',
        body: '사용자가 놓치면 안 되는 것에는 Toast를 쓰지 않아요. 잠깐 보이고 사라지므로 놓치면 다시 확인할 방법이 없어요.',
        do: ['반드시 확인해야 하는 오류나 안내는 화면에 계속 남는 Alert를 써요'],
        dont: ["'저장하지 못했습니다'처럼 다음 행동이 필요한 실패를 Toast 하나로 끝내지 않아요"],
      },
      {
        id: 'same-words',
        title: 'Same action, same words',
        body: '결과는 무엇을 어떻게 했는지 한 문장으로 알려요. 같은 행동은 화면이 달라도 같은 말로 쓰고, 개수의 단위는 그 표가 쓰는 단위(개, 건)와 같게 써요. 끝에 덧붙이는 안내도 화면마다 같은 문장으로 둬요.',
        do: ["'12건을 해결 처리했습니다'처럼 표의 단위로 적어요"],
        dont: ["표는 건으로 세는데 Toast는 '12개를 해결했습니다'로 적어요"],
      },
      {
        id: 'action-only-for-undo',
        title: 'Action only for undo',
        body: '되돌리기를 제공할 때만 동작을 둬요. 사라지는 물건에 여러 선택지를 담으면 고르기 전에 사라져요.',
        do: ['삭제 직후처럼 되돌릴 수 있는 동작에만 Action을 둬요'],
        dont: ['Toast 안에 여러 동작을 나란히 두지 않아요'],
      },
      {
        id: 'behavior',
        title: 'Behavior',
        body: 'Toast는 앱 전체에 하나뿐인 뷰포트로 포털되어 화면 오른쪽 아래에 뜨고, 5초 안에 사라져요. 이 문서의 예시는 격자마다 제자리에 보여야 해서 문서 전용 뷰포트에 열림 상태를 고정해 두었어요. Usage의 저장 완료만 진짜로 나타났다 사라지는 예시예요.',
      },
    ],
    usage: [
      { id: 'save-complete', title: '저장 완료', note: '성공하면 잠깐 나타났다 사라져요. 버튼을 눌러 실제로 확인해요' },
      { id: 'delete-undo', title: '삭제 후 되돌리기', note: '삭제를 실행하면서 동시에 되돌릴 길을 남겨요' },
      { id: 'copy-complete', title: '복사 완료', note: '클립보드 복사처럼 결과가 바로 보이지 않는 동작을 확인해 줘요' },
      { id: 'background-task-done', title: '백그라운드 작업 종료', note: '다른 일을 하는 동안 끝난 작업을 알려요' },
    ],
    cases: [
      { id: 'stacked', title: '여럿이 겹치는 경우', note: '뷰포트 안에서 세로로 쌓이고 오래된 것이 위로 밀려요' },
      { id: 'long-message', title: '메시지가 긴 경우', note: '줄바꿈되지만 두어 줄을 넘기지 않게 짧게 써요' },
      { id: 'error', title: '오류인 경우', note: '실패를 Toast로 알리되 반드시 확인해야 하는 오류는 Alert를 함께 써요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '뷰포트 폭이 줄어들고 Toast는 그 폭을 채워요' },
    ],
    verified: true,
  },
  {
    id: 'tooltip',
    name: 'Tooltip',
    aliases: ['툴팁', '말풍선', '설명', 'hint'],
    category: 'feedback',
    status: 'stable',
    addedIn: 'v0.8.0',
    changedIn: 'v0.32.0',
    purpose: '가리키는 것의 이름이나 짧은 설명을 보여요.',
    whenToUse: [
      '아이콘만 있는 버튼처럼 가리키는 것의 이름이나 짧은 설명을 보일 때 써요.',
    ],
    whenNotToUse: [
      '중요한 정보를 Tooltip에만 두지 않아요.',
      '안에 누를 것이 있으면 Popover를 써요.',
    ],
    accessibility: [
      '호버뿐 아니라 키보드 포커스로도 열려요. 아이콘만 있는 버튼은 Tooltip과 함께 aria-label도 줘요.',
    ],
    related: [
      { id: 'popover', why: '안에 누를 것이 있을 때' },
      { id: 'button', why: '아이콘만 있는 버튼' },
    ],
    anatomy: [
      {
        part: 'trigger',
        label: 'Trigger',
        note: 'Tooltip을 여는 요소',
      },
      {
        part: 'content',
        label: 'Content',
        note: 'bg-foreground, 글자 text-background와 text-body-3-regular, 모서리 radius-md, z-popover. 테두리와 그림자는 없어요',
      },
      {
        part: 'tail',
        label: 'Tail',
        note: '몸통과 같은 bg-foreground. showTail로 켜고 꺼요',
        optional: true,
      },
    ],
    /*
     * side는 트리거 자체에는 아무 시각 차이를 남기지 않는다 — 말풍선이
     * 열려야만 값이 갈린다. defaultOpen으로 강제해 봤지만 Radix
     * Tooltip은 열림 상태를 포인터·포커스가 쥐고 있어 유지되지
     * 않았다(실측: 격자에 똑같이 생긴 트리거만 남고 말풍선은 0개).
     * Select가 open을, Dropdown Menu가 open·align을 축에서 뺀 것과
     * 같은 이유로 properties에 두지 않는다. side prop 자체는
     * 컴포넌트에 그대로 있고 위치 차이는 Usage·Cases에서 실제
     * 호버로 보인다.
     *
     * 위치(placement)와 꼬리(showTail)는 열린 말풍선끼리 비교해야 뜻이
     * 있어서, Properties 축 대신 TooltipPage의 Placement·Tail 절에서
     * open을 제어 값으로 넘겨 열어 둔 채로 보인다. 축 무대는 render가
     * 말풍선을 붙일 무대(container)를 모르므로 열어 두면 body에 떠서
     * 스크롤해도 GNB 위에 남는다.
     */
    properties: [],
    guidelines: [
      {
        id: 'icon-only-button',
        title: 'Icon-only buttons',
        body: '아이콘만 있는 버튼에는 반드시 Tooltip을 붙여요. 글자가 없으면 아이콘의 뜻을 짐작해야 해요.',
        do: ['아이콘만 있는 버튼에 Tooltip으로 이름을 붙여요', '스크린리더용 이름도 aria-label로 함께 줘요'],
        dont: ['아이콘만 두고 이름을 어디에도 남기지 않아요'],
      },
      {
        id: 'not-only-source',
        title: 'Not the only source',
        body: '중요한 정보를 Tooltip에만 두지 않아요. 터치 기기는 호버가 없어 트리거를 탭해야만 알 수 있고, 지나가다 우연히 발견되지 않아요.',
        do: ['비활성 이유처럼 중요한 정보는 화면에 먼저 보이게 하고 Tooltip은 보조로 둬요'],
        dont: ['비활성인 이유를 Tooltip에만 적어 두지 않아요'],
      },
      {
        id: 'single-line',
        title: 'Single line',
        body: 'Tooltip 글은 한 줄을 넘기지 않아요. 길어지면 본문이나 Dialog로 옮겨요.',
        do: ['한 줄로 끝나는 짧은 문구만 담아요'],
        dont: ['여러 문장을 Tooltip 안에 욱여넣지 않아요'],
      },
      {
        id: 'behavior',
        title: 'Behavior',
        body: '꼬리는 트리거 가운데를 가리키고 몸통에 이음새 없이 붙어요. Tooltip 몸통의 자리는 placement로 정해요(Placement 절). 표 머리처럼 넘침이 잘리는 컨테이너 안에서도 잘리지 않게 Portal로 그려져요. 바탕은 라이트에서 검정, 다크에서 흰색이에요. 호버와 포커스는 물론 클릭해도 Tooltip이 뜨고, 바깥을 클릭해야 닫혀요.',
      },
    ],
    usage: [
      { id: 'icon-button', title: '아이콘 버튼', note: '아이콘만 있는 버튼의 이름을 밝혀요' },
      { id: 'truncated-text', title: '줄임된 글', note: '표에서 잘린 값의 전체 글을 보여요' },
      { id: 'disabled-reason', title: '비활성 이유', note: '화면에 보이는 안내를 보조하는 자리로만 써요' },
      { id: 'table-header', title: '표 머리의 설명', note: '열 이름만으로 부족한 뜻을 덧붙여요' },
    ],
    cases: [
      { id: 'long-text', title: '글이 긴 경우', note: '한 줄을 넘기면 여러 줄로 줄바꿈돼요' },
      { id: 'screen-edge', title: '화면 가장자리', note: '자리가 없으면 반대쪽으로 자동으로 뒤집혀요' },
      { id: 'touch-device', title: '터치 기기', note: '호버가 없어 우연히 발견되진 않지만 탭하면 떠요. 스크린리더용 이름은 aria-label로 따로 남겨요' },
      { id: 'narrow-screen', title: '좁은 화면', note: '트리거가 줄바꿈되어도 Tooltip 위치는 트리거를 따라가요' },
    ],
    verified: true,
  },
]

export function getComponent(id: string): ComponentMeta | undefined {
  return components.find((c) => c.id === id)
}

export function getComponentsByCategory(category: ComponentCategory): ComponentMeta[] {
  return components.filter((c) => c.category === category)
}

/** 카테고리 순서대로 묶은 컴포넌트 목록. 묶음 안은 이름순이다. */
export function componentsByCategory(): { category: ComponentCategory; items: ComponentMeta[] }[] {
  return categoryOrder.map((category) => ({
    category,
    items: getComponentsByCategory(category).sort((a, b) => a.name.localeCompare(b.name)),
  }))
}

export function getProperty(meta: ComponentMeta, name: string): ComponentProperty | undefined {
  return meta.properties.find((p) => p.name === name)
}

export function componentStats(): { total: number; verified: number; stable: number } {
  return {
    total: components.length,
    verified: components.filter((c) => c.verified).length,
    stable: components.filter((c) => c.status === 'stable').length,
  }
}
