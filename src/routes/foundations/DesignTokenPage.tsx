import { useEffect, useState } from 'react'
import tokensCss from '@/styles/tokens.css?raw'
import { DocPage, DocSection } from '@/components/docs/DocPage'
import { DoDont } from '@/components/docs/DoDont'
import { TokenTable } from '@/components/docs/TokenTable'
import { parseRoleColorNames, parseTokenNames, readTokens, type TokenRow } from '@/lib/tokens'
import { Card } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

/**
 * 접두사별 토큰 묶음. 이름은 tokens.css에서 파싱하고 값은 실측하므로
 * 토큰을 더하거나 지우면 아래 표가 저절로 따라온다.
 */
type TokenGroup = {
  prefix: string
  /** 이 접두사가 무엇을 담는지 한 줄 */
  note: string
  /** 표를 읽을 때 오해할 만한 점이 있으면 덧붙인다 */
  caution?: string
  names: string[]
}

const GROUPS: TokenGroup[] = [
  {
    prefix: '--color-',
    note: '배경, 글자, 선, 상태의 역할별 색이에요. 라이트와 다크가 같은 이름을 쓰고 값만 달라요.',
    caution: '이름에 annotation이 들어간 토큰은 이 문서 사이트의 주석 전용이에요. 표에 함께 나오지만 제품 UI에는 쓰지 않아요.',
    names: parseRoleColorNames(tokensCss),
  },
  {
    prefix: '--radius-',
    note: '모서리 둥글기 단계예요. 모두 기준값 --radius 하나에서 파생되므로 기준을 바꾸면 함께 움직여요.',
    names: parseTokenNames(tokensCss, '--radius-'),
  },
  {
    prefix: '--spacing-',
    note: '컨트롤과 테이블 행의 고정 높이예요. 어드민의 정보 밀도를 이 축 하나에서 통제해요.',
    names: parseTokenNames(tokensCss, '--spacing-'),
  },
  {
    prefix: '--shadow-',
    note: '떠 있는 면의 그림자예요. 장식이 아니라 표면이 어느 층에 있는지를 나타내는 데 써요. --shadow-sticky-edge는 표의 고정 열 안쪽 가장자리에 두는 가로 방향 그림자예요. 그 뒤로 가려진 열이 있을 때만 보여요. 왼쪽 고정 열의 오른쪽에 떨어지는 방향으로 적고, 오른쪽 고정 열은 뒤집어 써요. 세기는 라이트에서 --shadow-popover와 같은 검정 12%이고, 다크는 바탕이 어두워 같은 농도로는 보이지 않아 60%로 올렸어요.',
    names: parseTokenNames(tokensCss, '--shadow-'),
  },
  {
    prefix: '--z-index-',
    note: '겹치는 요소의 쌓임 순서예요. 값이 컴포넌트마다 흩어지지 않게 한곳에 모아 둬요.',
    names: parseTokenNames(tokensCss, '--z-index-'),
  },
  {
    prefix: '--text-',
    note: '글자 크기와 줄 간격이에요. Tailwind 기본 스케일 대신 픽셀 값을 이름으로 쓰는 열두 단계(text-11~text-48)를 전부 새로 정의했고, 크기마다 줄 간격을 하나씩 함께 선언해 아래 표에는 스물네 줄(크기 열둘 + 줄 간격 열둘)이 떠요.',
    names: parseTokenNames(tokensCss, '--text-'),
  },
]

const ALL_NAMES = GROUPS.flatMap((group) => group.names)

const LAYERS = [
  {
    step: '1',
    name: '원시값',
    where: ':root와 .dark',
    body: '좌표와 수치가 직접 적히는 유일한 자리예요. 테마에 따라 달라지는 값은 두 블록에 같은 이름으로 한 벌씩 둬요.',
  },
  {
    step: '2',
    name: '시맨틱 역할',
    where: '@theme inline',
    body: '1층의 값을 var()로 받아 접두사가 붙은 이름으로 올려요. 이름이 값이 아니라 쓰임을 말하는 층이에요.',
  },
  {
    step: '3',
    name: '컴포넌트 사용',
    where: '유틸리티 클래스',
    body: '2층 이름에서 만들어진 bg-primary, rounded-md, h-control, z-drawer 같은 클래스만 써요.',
  },
]

/**
 * 예로 든 이름이 tokens.css에 실제로 있는지 확인한 규칙만 남긴다.
 * 토큰이 사라지면 규칙 행도 함께 사라져, 없는 이름을 가리키는 일이 없다.
 */
const NAMING_RULES = [
  { shape: '--color-<역할>', meaning: '그 역할의 배경 또는 주색', example: '--color-primary' },
  {
    shape: '--color-<역할>-foreground',
    meaning: '그 배경 위에 놓이는 글자색',
    example: '--color-primary-foreground',
  },
  {
    shape: '--spacing-<축>[-<크기>]',
    meaning: '밀도 축의 고정 높이, 크기 접미사는 선택',
    example: '--spacing-control',
  },
  { shape: '--radius-<크기>', meaning: '모서리 단계', example: '--radius-md' },
  { shape: '--shadow-<용도>', meaning: '그림자 단계', example: '--shadow-card' },
  { shape: '--z-index-<레이어>', meaning: '쌓임 순서', example: '--z-index-drawer' },
  { shape: '--text-<크기>', meaning: '글자 크기', example: '--text-11' },
  {
    /* Tailwind가 정한 짝 이름이다. text-<크기> 유틸리티가 이 이름을 줄 간격으로 읽는다 */
    shape: '--text-<크기>--line-height',
    meaning: '그 크기의 줄 간격',
    example: '--text-16--line-height',
  },
].filter((rule) => ALL_NAMES.includes(rule.example))

/** 테마가 바뀌면 실측값도 바뀌므로 루트의 클래스 변화를 지켜본다. */
function useMeasuredGroups(): TokenRow[][] {
  const [rows, setRows] = useState<TokenRow[][]>(() => GROUPS.map(() => []))

  useEffect(() => {
    const measure = () =>
      setRows(GROUPS.map((group) => readTokens(group.names, group.prefix, tokensCss)))
    measure()
    const observer = new MutationObserver(measure)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  return rows
}

export function DesignTokenPage() {
  const measured = useMeasuredGroups()

  return (
    <DocPage
      title="Design Token"
      description="토큰은 원시값에서 시작해 역할 이름을 거쳐 유틸리티 클래스로 내려와요. 이 문서는 그 층과 이름 규칙, 지금 정의된 토큰 전체를 담아요."
    >
      <DocSection title="Overview">
        <p className="text-muted-foreground text-body-2-regular">
          토큰이 어떤 층으로 나뉘고 이름의 각 부분이 무엇을 뜻하는지 정해요. 개별 색을 무엇으로
          할지는 Color와 Palette에서 다루고, 이 문서는 그 값이 어떤 이름으로 어디에 적히는지만
          다뤄요. 새 토큰을 만들거나 쓸 토큰을 찾을 때 이 문서를 먼저 봐요.
        </p>
      </DocSection>

      <DocSection title="Layers">
        <Card variant="surface" className="gap-0 divide-y overflow-hidden py-0">
          {LAYERS.map((layer) => (
            <div key={layer.step} className="flex flex-wrap gap-x-4 gap-y-1 p-4 md:flex-nowrap">
              <span className="text-muted-foreground w-6 shrink-0 text-body-2-regular">{layer.step}</span>
              <span className="w-28 shrink-0 text-label-1-medium">{layer.name}</span>
              <span className="flex-1 text-body-2-regular">{layer.body}</span>
              <span className="text-muted-foreground w-full text-caption-1-regular md:w-32 md:shrink-0">
                {layer.where}
              </span>
            </div>
          ))}
        </Card>
        <p className="text-muted-foreground text-body-2-regular">
          컴포넌트가 1층 값이나 임의 수치를 직접 적으면 그 자리만 시스템에서 떨어져 나와요. 다크
          테마에서 그 색만 바뀌지 않고, 밀도를 조정할 때 그 높이만 남고, 무엇을 고쳐야 하는지
          찾으려면 파일을 전부 뒤져야 해요. 컴포넌트가 2층 이름만 쓰면 바꿀 곳이 tokens.css 한
          곳으로 모여요.
        </p>
        <p className="text-muted-foreground text-body-2-regular">
          새 토큰을 더할 때는 테마에 따라 값이 달라지는지를 먼저 봐요. 달라지면{' '}
          <code className="text-body-3-regular font-mono">:root</code>와 <code className="text-body-3-regular font-mono">.dark</code> 양쪽에 값을
          적고 <code className="text-body-3-regular font-mono">@theme inline</code>에서 접두사가 붙은 이름으로 이어줘요.
          달라지지 않으면 <code className="text-body-3-regular font-mono">@theme inline</code>에 값을 바로 적어요. 지금
          간격, 그림자, 쌓임 순서, 글자 크기가 그래요. 어느 쪽이든 컴포넌트가 만지는 것은
          유틸리티 클래스뿐이에요.
        </p>
      </DocSection>

      <DocSection title="Naming">
        <p className="text-muted-foreground text-body-2-regular">
          이름은 접두사와 역할로 이루어져요. 접두사가 그 값이 어떤 종류인지를, 뒤에 붙는 낱말이
          어디에 쓰이는지를 말해요. 값을 가리키는 낱말은 이름에 넣지 않아요.
        </p>
        <Card variant="surface" padding="none" className="gap-0 py-0">
          <Table density="compact" label="토큰 이름의 형태">
            <TableHeader>
              <TableRow>
                <TableHead>형태</TableHead>
                <TableHead>뜻</TableHead>
                <TableHead>예</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {NAMING_RULES.map((rule) => (
                <TableRow key={rule.shape}>
                  <TableHead scope="row" className="text-foreground text-body-3-semibold whitespace-nowrap">
                    <code className="text-body-3-regular font-mono">{rule.shape}</code>
                  </TableHead>
                  <TableCell className="whitespace-normal">{rule.meaning}</TableCell>
                  <TableCell className="text-muted-foreground">
                    <code className="text-body-3-regular font-mono">{rule.example}</code>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
        <p className="text-muted-foreground text-body-2-regular">
          짝 규칙이 하나 있어요. 배경으로 쓰는 색 토큰에는 같은 이름에{' '}
          <code className="text-body-3-regular font-mono">-foreground</code>를 붙인 짝이 있고, 그 배경을 쓰면 글자색은 반드시
          그 짝을 써요. <code className="text-body-3-regular font-mono">bg-primary</code> 위의 글자는{' '}
          <code className="text-body-3-regular font-mono">text-primary-foreground</code>이에요. 짝을 지키면 라이트와 다크
          어느 쪽에서도 글자가 배경에 묻히지 않아요.
        </p>
      </DocSection>

      <DocSection title="All tokens">
        <p className="text-muted-foreground text-body-2-regular">
          아래 목록은 tokens.css를 읽어 만들고, 값은 지금 적용된 테마에서 실측한 것이에요. 테마를
          바꾸면 색 값도 함께 바뀌어요. 값이나 변수 이름에 마우스를 올린 뒤 누르면 복사돼요.
        </p>
        {GROUPS.map((group, index) => (
          <div key={group.prefix} className="flex flex-col gap-2">
            <div className="flex items-baseline gap-2">
              <h3 className="text-label-1-medium">
                <code className="text-body-3-regular font-mono">{group.prefix}</code>
              </h3>
              <span className="text-muted-foreground text-caption-1-regular">{group.names.length}개</span>
            </div>
            <p className="text-muted-foreground text-caption-1-regular">{group.note}</p>
            {group.caution && <p className="text-annotation text-caption-1-regular">{group.caution}</p>}
            <TokenTable rows={measured[index]} label={`${group.prefix} 토큰`} />
          </div>
        ))}
      </DocSection>

      <DocSection title="Guidelines">
        <DoDont
          do={[
            '컴포넌트에서는 역할 이름에서 나온 유틸리티만 써요',
            '배경 토큰을 쓰면 짝이 되는 -foreground를 글자색으로 써요',
            '테마에 따라 달라지는 값은 라이트와 다크에 같은 이름으로 한 벌씩 둬요',
            '새 토큰의 이름은 위 Naming의 형태에 맞춰 지어요',
          ]}
          dont={[
            '컴포넌트에 색, 간격, 모서리 값을 직접 적지 않아요',
            '역할이 아니라 값을 가리키는 이름을 만들지 않아요',
            '한 토큰의 값을 특정 화면에서만 다르게 덮어쓰지 않아요',
            '문서 주석 전용 토큰을 제품 UI에 쓰지 않아요',
          ]}
        />
      </DocSection>
    </DocPage>
  )
}
