import { DocPage, DocSection } from '@/components/docs/DocPage'
import { DoDont } from '@/components/docs/DoDont'
import { CopyPairs, type CopyExample } from '@/components/docs/CopyPair'
import { Card } from '@/components/ui/card'

const BUTTON_EXAMPLES: CopyExample[] = [
  {
    situation: '삭제 확인 다이얼로그',
    dont: '확인 / 취소',
    do: '삭제 / 취소',
    why: '버튼만 보고 누르는 사람이 많아요. 라벨이 결과를 말하면 제목을 다시 읽지 않아도 돼요.',
  },
  {
    situation: '초대 다이얼로그',
    dont: '예 / 아니오',
    do: '초대 보내기 / 취소',
    why: '예와 아니오는 질문 문장이 있어야 뜻이 생겨요. 행동 이름은 혼자서도 뜻이 통해요.',
  },
  {
    situation: '설정 화면 하단',
    dont: '제출',
    do: '변경 사항 저장',
    why: '어디로 무엇이 가는지 알 수 없는 낱말이에요. 저장인지 발행인지 라벨이 말해야 해요.',
  },
]

const FORM_EXAMPLES: CopyExample[] = [
  {
    situation: '폼 라벨',
    dont: '이메일을 입력해 주세요',
    do: '이메일',
    why: '라벨은 명사예요. 요청은 도움말과 오류 메시지가 해요.',
  },
  {
    situation: '도움말',
    dont: '올바른 값을 입력하세요',
    do: '영문 소문자, 숫자, 하이픈만 씁니다. 만든 뒤에는 바꿀 수 없습니다.',
    why: '도움말은 입력하기 전에 알아야 할 것만 적어요. 입력한 뒤에 알려줄 것은 오류 메시지의 몫이에요.',
  },
  {
    situation: 'placeholder',
    dont: "라벨 없이 placeholder에 '이름'",
    do: "라벨은 '이름', placeholder는 '홍길동'",
    why: 'placeholder는 입력을 시작하면 사라져요. 라벨을 대신할 수 없고, 형식 규칙도 담을 수 없어요.',
  },
]

const ERROR_EXAMPLES: CopyExample[] = [
  {
    situation: '입력 형식 오류',
    dont: 'ValidationError: email is invalid',
    do: '이메일 형식이 아닙니다. example@company.com 형태로 입력하세요.',
    why: '예외 이름은 사용자가 할 수 있는 일을 알려주지 않아요. 고칠 방법을 예시 형태로 보여줘요.',
  },
  {
    situation: '요청 실패',
    dont: '요청 시간이 초과되었습니다. (TimeoutError)',
    do: '서버 응답이 늦어 저장하지 못했습니다. 다시 시도하세요. 계속 실패하면 요청 ID 8f2c1a를 전달하세요.',
    why: '코드를 숨기라는 뜻은 아니에요. 문장으로 상황을 말한 뒤, 지원에 필요한 식별자만 뒤에 붙여요.',
  },
]

const EMPTY_EXAMPLES: CopyExample[] = [
  {
    situation: '첫 진입',
    dont: '데이터가 없습니다',
    do: '아직 만든 API 키가 없습니다. 키를 만들면 이 목록에 표시됩니다. [API 키 만들기]',
    why: '빈 상태는 없다는 사실, 채우는 방법, 버튼 하나로 세 줄을 채워요. 버튼을 둘 이상 두지 않아요.',
  },
  {
    situation: '검색 결과 0건',
    dont: '결과 없음',
    do: "'홍길동'과 일치하는 사용자가 없습니다. 철자를 확인하거나 필터를 지우세요. [필터 지우기]",
    why: '검색 결과가 빈 것은 데이터가 없는 것과 달라요. 만들기 버튼이 아니라 조건을 되돌리는 버튼을 둬요.',
  },
]

const NOTATION = [
  { item: '문체', rule: '~합니다체. 행동을 요청할 때만 ~하세요', avoid: '~해 주세요, ~하십시오, ~해요' },
  { item: '숫자', rule: '아라비아 숫자와 천 단위 쉼표. 예: 12,400', avoid: '1.2만, 일만 이천' },
  { item: '단위', rule: '숫자에 붙여 써요. 예: 12MB, 3초, 45%, 3명', avoid: '12 MB, 3 명' },
  { item: '날짜', rule: 'YYYY-MM-DD. 예: 2026-08-25', avoid: '2026년 8월 25일, 08/25/26' },
  { item: '시각', rule: '24시간제. 예: 2026-08-25 14:30. 초는 로그에만', avoid: '오후 2시 30분' },
  { item: '상대 시간', rule: '1시간 안쪽만 3분 전. 그보다 오래됐으면 절대 시각', avoid: '3일 전, 지난주' },
  { item: '기간', rule: '물결 앞뒤로 공백. 예: 2026-08-01 ~ 2026-08-25', avoid: '2026-08-01~2026-08-25' },
  { item: '마침표', rule: '완전한 문장에만. 라벨, 버튼, 표 셀, 제목에는 찍지 않아요', avoid: '저장.' },
  { item: '느낌표', rule: '쓰지 않아요', avoid: '저장했습니다!' },
  {
    item: '물음표',
    rule: "쓰지 않아요. 확인 다이얼로그 제목은 명사구로 써요. 예: '사용자 3명 삭제'",
    avoid: '정말 삭제하시겠습니까?',
  },
  { item: '인용', rule: "사용자가 넣은 값과 항목 이름에 작은따옴표. 예: '홍길동'", avoid: '"홍길동", 「홍길동」' },
  { item: '말줄임표', rule: '누르면 추가 입력을 받는 창이 열릴 때만. 예: 내보내기…', avoid: '내보내기...' },
  { item: '영문', rule: '기술 고유명사는 원문 그대로. 예: API, Webhook, OAuth', avoid: '에이피아이, 웹훅' },
  { item: '필수 표시', rule: '필수가 기본. 선택 항목에만 (선택)을 붙여요', avoid: '필수 라벨마다 별표' },
  { item: '오류', rule: '오류', avoid: '에러' },
  { item: '문서 구조', rule: '영문. 예: Anatomy, Properties, Guidelines', avoid: '구조, 속성, 지침' },
  { item: '나열', rule: '쉼표로 이어요. 예: 색, 간격, radius', avoid: '가운뎃점(색·간격·radius), 빗금' },
  { item: '문장 잇기', rule: '문장을 나눠요. 이유나 덧붙임도 새 문장으로 써요', avoid: '줄표(—, –)로 두 문장 잇기' },
  { item: '순서', rule: '번호 목록(1. 2. 3.)으로 써요. 짧으면 문장으로 풀어요', avoid: '화살표(→), 원문자(①②③), ※' },
]

export function WritingPage() {
  return (
    <DocPage
      title="Writing"
      description="화면에 들어가는 문구를 매번 새로 고민하지 않기 위한 규칙이에요. 판단이 갈릴 만한 자리에서는 이 시스템의 표기를 하나로 정해 두었으니, 고민이 생기면 아래 Notation을 먼저 봐요."
    >
      <DocSection title="Overview">
        <p className="text-muted-foreground text-body-2-regular">
          버튼 라벨, 오류 메시지 같은 실제 문구의 표기 규칙을 정해요. 어떤 태도와 톤으로
          말할지는 Voice and Tone에서 다루고, 이 문서는 그 톤을 구체적 문장으로 옮기는 표기만
          다뤄요. 화면에 넣을 문구의 정확한 표현이 궁금할 때 이 문서를 찾아요.
        </p>
      </DocSection>

      <DocSection title="Button labels">
        <p className="text-muted-foreground text-body-2-regular">
          동사로 시작하고 누른 뒤의 결과를 말해요. 다이얼로그의 확인 버튼은 제목에 쓴 동사와 같은 낱말을
          써요. 길이는 두 자에서 여섯 자 사이로 두고, 아이콘 전용 버튼의 aria-label에는 같은 문구를
          넣어요. 취소는 언제나 '취소'로 고정하되, 아무것도 하지 않고 창만 닫을 때는 '닫기'를 써요.
        </p>
        <CopyPairs items={BUTTON_EXAMPLES} />
      </DocSection>

      <DocSection title="Form labels">
        <p className="text-muted-foreground text-body-2-regular">
          라벨은 조사 없는 명사예요. 도움말은 입력 전에 필요한 정보만 담고, 한 줄을 넘기지 않아요. 어드민
          폼은 대부분 필수이므로 별표를 다는 대신 선택 항목에만 (선택)을 붙여요.
        </p>
        <CopyPairs items={FORM_EXAMPLES} />
      </DocSection>

      <DocSection title="Error messages">
        <p className="text-muted-foreground text-body-2-regular">
          무엇이 잘못됐는지와 어떻게 고치는지를 한 문장씩 써요. 필드 오류는 필드 바로 아래에, 요청 오류는
          토스트나 화면 상단 배너에 둬요. 예외 이름과 스택은 화면에 노출하지 않아요. 지원 요청에 필요한
          요청 ID만 문장 뒤에 붙여요.
        </p>
        <CopyPairs items={ERROR_EXAMPLES} />
      </DocSection>

      <DocSection title="Empty states">
        <p className="text-muted-foreground text-body-2-regular">
          제목은 없다는 사실, 설명은 채우는 방법, 버튼은 다음 행동 하나. 이 세 줄 구조를 모든 빈 상태에서
          지켜요. 검색이나 필터로 비워진 목록에는 만들기 버튼 대신 조건을 되돌리는 버튼을 둬요.
        </p>
        <CopyPairs items={EMPTY_EXAMPLES} />
      </DocSection>

      <DocSection title="Language">
        <p className="text-muted-foreground text-body-2-regular">
          이 문서 사이트의 화면 글은 두 언어를 나눠 써요. 구조를 가리키는 이름은 영어로, 읽는 문장과
          라벨은 한국어로 써요.
        </p>
        <ul className="text-muted-foreground flex list-disc flex-col gap-1.5 pl-5 text-body-3-regular">
          <li>영어로 두는 것: 절 제목, 문서 이름, 컴포넌트 이름, 속성 이름과 값, 코드 식별자</li>
          <li>
            한국어로 쓰는 것: 설명문, 표 안의 서술, 지침의 규칙 문장, 상태 줄과 안내 같은 라벨.
            마지막 변경 날짜도 한국어 문장으로 적어요.
          </li>
          <li>이미 영어로 굳은 용어는 그대로 두고, 그 용어를 살린 채 나머지를 한국어로 풀어요.</li>
          <li>
            표의 머리 행은 언어를 섞지 않아요. 열 이름 하나라도 영어면 머리 행 전체를 영어로,
            모든 열 이름이 한국어면 머리 행을 한국어로 둬요.
          </li>
        </ul>
      </DocSection>

      <DocSection title="Site voice">
        <p className="text-muted-foreground text-body-2-regular">
          이 문서 사이트가 읽는 사람에게 하는 말은 해요체로 써요. 제품 화면에 들어갈 문구는 아래
          Notation의 문체(합니다체)를 따르므로, 두 말투가 한 문서 안에 함께 있어도 섞인 것이 아니에요.
          예시 상자 안의 글과 좋은 예, 나쁜 예로 보여 주는 문구는 제품의 말이고, 그 밖의 글은 문서의 말이에요.
        </p>
        <ul className="text-muted-foreground flex list-disc flex-col gap-1.5 pl-5 text-body-3-regular">
          <li>
            해요체로 쓰는 것: 설명문, 컴포넌트의 목적과 부위, 속성 한 줄 설명, 지침 문장, 상태 줄과
            안내 라벨, Updates 기록, llms.txt
          </li>
          <li>릴리스 제목처럼 짧은 명사구는 명사로 끝내도 돼요. 문장으로 쓸 때만 해요체로 맺어요.</li>
          <li>
            사람이나 역할 이름을 쓰지 않아요. 누가 하는지 대신 무엇을 하는지 쓰고, 이 시스템을 받아
            쓰는 개별 프로젝트는 소비 프로젝트라고 불러요.
          </li>
          <li>
            문서 안에서 컴포넌트는 LNB 이름(Button, Dialog, Data Table)으로 불러요. 문단에서 처음
            나오는 컴포넌트 이름은 그 문서로 링크하고, 같은 문단 안에서 되풀이하면 링크하지 않아요.
            체크박스, 툴팁 같은 음역은 검색 별칭에만 남겨요.
          </li>
          <li>
            컴포넌트가 아닌 화면 영역은 Patterns의 Structure 이름(필터 줄, 대량 작업 줄, 페이지 줄)으로
            불러요.
          </li>
          <li>
            기호 규칙은 아래 Notation의 나열, 문장 잇기, 순서 행을 따라요. 코드, 토큰 이름, 값 표기
            안의 기호는 그대로 둬요.
          </li>
          <li>
            문서 데이터와 llms.txt에 합니다체, '-다' 종결, 가운뎃점, 줄표, 화살표가 들어가면 테스트가
            실패해요.
          </li>
        </ul>
      </DocSection>

      <DocSection title="Notation">
        <p className="text-muted-foreground text-body-2-regular">
          아래는 이 시스템에서 하나로 정한 표기예요. 취향 문제로 보이더라도 화면마다 다르게 쓰면 같은
          데이터가 다른 것처럼 보여요.
        </p>
        <Card variant="surface" className="gap-0 divide-y overflow-hidden py-0">
          <div className="text-muted-foreground bg-surface-raised flex gap-4 px-4 py-2 text-caption-1-semibold">
            <span className="w-20 shrink-0">항목</span>
            <span className="flex-1">이 시스템의 표기</span>
            <span className="hidden w-56 shrink-0 md:block">쓰지 않는 표기</span>
          </div>
          {NOTATION.map((row) => (
            <div key={row.item} className="flex flex-wrap gap-x-4 gap-y-1 p-4 md:flex-nowrap">
              <span className="w-20 shrink-0 text-label-2-medium">{row.item}</span>
              <span className="flex-1 text-body-3-regular">{row.rule}</span>
              <span className="text-muted-foreground w-full text-caption-1-regular md:w-56 md:shrink-0">
                {row.avoid}
              </span>
            </div>
          ))}
        </Card>
      </DocSection>

      <DocSection title="Guidelines">
        <DoDont
          do={[
            '버튼 라벨은 동사로 시작하고 결과를 말해요',
            '라벨은 명사, 도움말은 입력 전에 필요한 정보만 써요',
            '오류는 무엇이 잘못됐는지와 고치는 방법을 함께 써요',
            '숫자, 날짜, 단위는 표기 규칙을 그대로 따라요',
          ]}
          dont={[
            "'확인', '제출', '예/아니오'를 버튼 라벨로 쓰지 않아요",
            'placeholder로 라벨을 대신하지 않아요',
            '예외 이름과 스택을 사용자 화면에 노출하지 않아요',
            '한 화면에서 날짜 표기를 두 가지로 섞지 않아요',
          ]}
        />
      </DocSection>
    </DocPage>
  )
}
