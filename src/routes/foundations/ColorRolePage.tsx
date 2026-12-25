import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import tokensCss from '@/styles/tokens.css?raw'
import { CopyValue } from '@/components/docs/CopyValue'
import { DocPage, DocSection } from '@/components/docs/DocPage'
import { DoDont } from '@/components/docs/DoDont'
import { ExampleFrame } from '@/components/docs/ExampleFrame'
import { toHex } from '@/lib/color'
import { parseRoleColorNames, readTokens, type TokenRow } from '@/lib/tokens'
import { cn } from '@/lib/utils'
import { Card } from '@/components/ui/card'

const COLOR_NAMES = parseRoleColorNames(tokensCss)

/**
 * 토큰이 어느 갈래에 속하는지 이름만 보고 정한다.
 * 위에서부터 먼저 맞는 곳에서 멈춘다 — 'accent-foreground'는 Emphasis가 아니라 Foreground이므로
 * '-foreground' 검사가 나머지보다 앞에 있어야 한다.
 *
 * Color 페이지도 이 함수로 견본을 묶는다 — 분류 로직이 두 곳에 따로 있으면
 * 같은 토큰을 두고 두 문서가 다른 말을 하게 된다.
 */
export function classify(name: string): string {
  if (name.startsWith('annotation')) return 'doc'
  if (name.endsWith('foreground')) return 'foreground'
  if (/^(border|input|ring)$/.test(name)) return 'line'
  /* 상태색의 옅은 면(-subtle)과 선(-border)도 같은 사건을 알리므로 Status에 든다 */
  if (/^(destructive|success|warning|info|neutral)(-(subtle|border))?$/.test(name)) return 'status'
  if (/^(primary|secondary|accent)$/.test(name)) return 'emphasis'
  if (/^chart-/.test(name)) return 'chart'
  return 'surface'
}

/** 화면에 보이는 순서. classify의 판단 순서와는 다르다.
 * Color 페이지도 같은 순서로 갈래를 늘어놓는다. */
export const BRANCHES: { id: string; title: string; lead: string }[] = [
  {
    id: 'surface',
    title: 'Surface',
    lead: '무언가를 담는 바닥이에요. 이 갈래끼리는 색조를 바꾸지 않고 밝기 차이만으로 층을 만들어요. 새 면이 필요하면 새 토큰을 만들기 전에 아래 Hierarchy에서 그 높이를 이미 맡은 토큰이 있는지 봐요.',
  },
  {
    id: 'foreground',
    title: 'Foreground',
    lead: '면 위에 얹히는 글자와 아이콘이에요. 이름이 배경 이름에 \'-foreground\'를 붙인 형태면 그 배경 위에서 쓰라는 뜻이에요. \'foreground\'는 짝 없이 \'background\' 위에서 쓰는 기본 글자색이에요. \'muted-foreground\'는 이름상 \'muted\'의 짝이지만 \'background\' 위에서 중요도가 낮은 글자에도 써요. 이 하나가 예외이고 나머지는 짝을 지켜요.',
  },
  {
    id: 'emphasis',
    title: 'Emphasis',
    lead: '사용자가 다음에 할 일을 가리켜요. 한 화면에서 \'primary\'는 하나예요. \'secondary\'는 같은 자리에 나란히 놓이는 보조 동작이고, \'accent\'는 hover나 선택처럼 잠깐 도드라지는 배경이에요.',
  },
  {
    id: 'status',
    title: 'Status',
    lead: '시스템이 알리는 결과예요. 화면을 꾸미려고 고르는 색이 아니라 사건이 정하는 색이라는 점에서 Emphasis와 달라요. 같은 버튼이라도 삭제라는 사건이 붙으면 \'destructive\'가 돼요. \'-subtle\'은 같은 뜻의 옅은 면, \'-border\'는 그 선이고, \'neutral-subtle\', \'neutral-border\'는 뜻이 없는 중립 상태의 짝이에요.',
  },
  {
    id: 'line',
    title: 'Line',
    lead: '면을 가르고 입력의 범위를 알려요. \'border\'는 면과 면 사이, \'input\'은 입력 컨트롤의 테두리, \'ring\'은 지금 키보드가 어디에 있는지 알리는 포커스 링이에요.',
  },
  {
    id: 'chart',
    title: 'Chart',
    lead: '차트 시리즈를 구분하는 범주형 색 6개와 그 옅은 면(\'chart-N-subtle\'), 크기를 한 색의 진하기로 읽는 순차형 6단계(\'chart-seq-N\')이에요. 범주형은 순서가 고정이고 절대 순환하지 않아요. 상태색(success, warning 등)은 사건이 정하는 색이라 시리즈로 재사용하지 않아요.',
  },
  {
    id: 'doc',
    title: 'Doc only',
    lead: '이 문서 사이트에서 주석을 그릴 때만 써요. 제품 UI의 어떤 역할도 맡지 않으므로 앞의 갈래들과 나란히 놓고 고르지 않고, 컴포넌트에서는 쓰지 않아요.',
  },
]

/** 위에서부터 답이 나오는 곳에서 멈춘다 */
const DECISION = [
  '다른 색 위에 올라가는 글자나 아이콘인가, Foreground',
  '면과 면을 가르는 선이거나 포커스를 알리는 링인가, Line',
  '시스템이 알리는 결과(성공, 경고, 안내, 위험)를 뜻하는가, Status',
  '사용자가 다음에 할 일을 가리키는가, Emphasis',
  '차트 시리즈를 구분하는 색인가, Chart',
  '무언가를 담는 바닥인가, Surface',
]

/*
 * 위에서 아래로 갈수록 바닥에서 멀어진다. 클래스는 Tailwind가 찾을 수 있게 그대로 적는다.
 * 테두리는 실제 화면과 같게 떠 있는 것(popover)에만 둔다. 바탕과 구획, 구획 안 묶음은
 * 면의 밝기로만 갈린다는 것을 상자 자체로 보이기 위해서다.
 */
const LAYERS: { name: string; layer: string; className: string; note: string }[] = [
  { name: 'canvas', layer: '바탕', className: 'bg-canvas', note: 'App Shell 본문 뒤, Page Header와 탭 줄이 놓이는 곳' },
  { name: 'card', layer: '구획', className: 'bg-card', note: '사이드바, 조회 패널, 처리 띠, Metric Card, 표 묶음' },
  { name: 'surface-raised', layer: '구획 안 묶음', className: 'bg-surface-raised', note: '구획 안에서 한 단계 더 뜬 묶음' },
  { name: 'popover', layer: '떠 있는 것', className: 'bg-popover border shadow-md', note: '선택 목록, 팝오버' },
]

/* 배경 층 규칙에서 테두리가 남는 자리. 모두 뜻이 있는 선이다 */
const BORDERS_KEPT = [
  '입력칸, 선택칸, 날짜 칸의 input 테두리와 hover, 포커스 링',
  'outline 버튼의 테두리와 페이지 번호의 현재 쪽 표시',
  '표 안의 행 구분선과 머리 행 아래 선',
  'line 탭의 아래 줄과 선택 표시줄',
  'Alert의 상태색 테두리',
  'Steps의 대기 단계 원 테두리와 단계 연결선',
  '선택 목록, 팝오버, 확인 창의 테두리와 그림자',
  '흰 면 위(확인 창, Sheet, 다른 Card 안)에 놓인 outlined 카드',
]

/* 면의 밝기가 대신 가르므로 테두리를 두지 않는 자리 */
const BORDERS_REMOVED = [
  '바탕 위 구획(조회 패널, 처리 띠, 요약 접이, Metric Card)의 Card 바깥선. Card variant를 surface로 둬요',
  '표 바깥선. 표 묶음을 감싼 Card surface가 대신 구획이 돼요',
  'App Shell 사이드바의 오른쪽 선',
  'Page Header의 아래 선',
]

const STATUS_MEANING: Record<string, { when: string; not: string }> = {
  success: {
    when: '요청이 끝났고 사용자가 더 할 일이 없어요. 저장 완료, 승인 완료.',
    not: '좋은 숫자를 돋보이게 하려고 쓰지 않아요.',
  },
  warning: {
    when: '지금 막지는 않지만 그대로 두면 문제가 돼요. 만료 임박, 한도 근접.',
    not: '단순히 눈에 띄어야 하는 곳에 쓰지 않아요.',
  },
  info: {
    when: '사용자의 행동과 무관하게 알아두어야 할 사실이에요. 점검 예정, 새 기능 안내.',
    not: '사용자가 지금 대응해야 하는 일에는 쓰지 않아요.',
  },
  destructive: {
    when: '되돌릴 수 없는 동작이거나 실패한 요청이에요. 삭제, 권한 회수, 요청 오류.',
    not: '되돌릴 수 있는 동작에는 쓰지 않아요.',
  },
}

/** 테마가 바뀌면 실측값도 바뀌므로 .dark 클래스 변화를 지켜본다. */
function useMeasuredTokens(names: string[]): TokenRow[] {
  const [rows, setRows] = useState<TokenRow[]>([])

  useEffect(() => {
    const measure = () => setRows(readTokens(names, '--color-'))
    measure()
    const observer = new MutationObserver(measure)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [names])

  return rows
}

/** 실측값을 hex로 바꾼 표. toHex는 document를 쓰므로 렌더 중이 아니라 여기서 부른다 */
function useHexMap(rows: TokenRow[]): Record<string, string> {
  const [hexes, setHexes] = useState<Record<string, string>>({})

  useEffect(() => {
    const next: Record<string, string> = {}
    for (const row of rows) next[row.name] = toHex(row.value)
    setHexes(next)
  }, [rows])

  return hexes
}

function TokenChip({ row, hex, partner }: { row: TokenRow; hex: string; partner?: string }) {
  return (
    <Card variant="surface" className="flex-row items-start gap-2 rounded-md p-2">
      <span
        className="mt-0.5 size-6 shrink-0 rounded border"
        style={{ background: `var(${row.cssVar})` }}
        aria-hidden
      />
      <div className="min-w-0 flex-1">
        <CopyValue value={row.name} className="text-caption-1-regular" />
        {hex && <CopyValue value={hex} className="text-muted-foreground text-caption-1-regular" />}
        {partner && (
          <p className="text-muted-foreground truncate px-1.5 text-caption-1-regular">짝 {partner}</p>
        )}
      </div>
    </Card>
  )
}

function Layer({ index, hexes }: { index: number; hexes: Record<string, string> }) {
  const layer = LAYERS[index]
  if (!layer) return null

  return (
    <div className={cn('rounded-lg p-3', layer.className)}>
      <div className="mb-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span className="text-caption-1-semibold">{layer.layer}</span>
        <code className="text-body-3-regular font-mono">{layer.name}</code>
        <span className="text-muted-foreground text-caption-1-regular">{hexes[layer.name]}</span>
        <span className="text-muted-foreground text-caption-1-regular">{layer.note}</span>
      </div>
      <Layer index={index + 1} hexes={hexes} />
    </div>
  )
}

export function ColorRolePage() {
  const rows = useMeasuredTokens(COLOR_NAMES)
  const hexes = useHexMap(rows)
  const names = new Set(rows.map((row) => row.name))

  /* 짝은 이름으로 찾는다 — 배경 이름 뒤에 '-foreground'가 붙은 토큰이 있으면 그것이 짝이다 */
  const pairOf = (name: string) =>
    names.has(`${name}-foreground`) ? `${name}-foreground` : undefined
  const pairs = rows.filter((row) => pairOf(row.name))

  /* Foreground 쪽에서는 반대 방향으로도 찾는다 — 'primary-foreground'의 짝은 'primary'다 */
  const partnerOf = (name: string) => {
    const pair = pairOf(name)
    if (pair) return pair
    const base = name.replace(/-foreground$/, '')
    return base !== name && names.has(base) ? base : undefined
  }

  return (
    <DocPage
      title="Color Role"
      description={`색 토큰을 ${BRANCHES.length}개 갈래로 나누고 갈래 사이의 위계를 정해요. 어느 색을 쓸지 고민하기 전에, 그 색이 무슨 역할을 맡는지부터 정해요.`}
    >
      <DocSection title="Overview">
        <p className="text-muted-foreground text-body-2-regular">
          역할 사이의 위계와 짝 규칙을 정해요. 개별 색상값의 원본과 시맨틱 토큰이 어느 원시
          값을 가리키는지는{' '}
          <Link to="/foundations/palette" className="underline underline-offset-2">
            Palette
          </Link>
          에서, 역할 이름으로 색을 쓴다는 규칙과 전체 토큰 목록은{' '}
          <Link to="/foundations/color" className="underline underline-offset-2">
            Color
          </Link>
          에서 다뤄요. 새 색이 필요하다고 느낄 때 그것을 어느 갈래에 넣을지, 이미 있는
          토큰으로 대신할 수 있는지 이 문서에서 판단해요. 아래 값은 지금 적용된 테마에서
          실측한 것이에요.
        </p>
      </DocSection>

      <DocSection title="Branches">
        <p className="text-muted-foreground text-body-2-regular">
          새 색을 어느 갈래에 넣을지는 아래 질문을 위에서부터 던져 답이 나오는 곳에서 멈추면
          정해져요. 순서가 중요해요. 삭제 버튼의 글자색은 Status이기 전에 Foreground이고,
          그래서 새 이름을 만들지 않고 이미 있는 짝을 써요.
        </p>
        <Card variant="surface" className="p-4">
          <ol className="flex list-decimal flex-col gap-1 pl-4">
            {DECISION.map((line) => (
              <li key={line} className="text-body-2-regular">
                {line}
              </li>
            ))}
          </ol>
        </Card>
        <p className="text-muted-foreground text-body-2-regular">
          이 절차는 제품 UI에 쓰는 색만 갈라요. 마지막 갈래인 Doc only는 절차에 걸리지 않는
          예외이고, 이 문서 사이트에서 주석을 그릴 때만 써요. 목록에 함께 두는 이유는 그
          토큰이 조용히 사라지지 않게 하기 위해서예요.
        </p>
        <div className="flex flex-col gap-3">
          {BRANCHES.map((branch) => {
            const members = rows.filter((row) => classify(row.name) === branch.id)
            return (
              <Card key={branch.id} variant="surface" className="gap-0 p-4">
                <p className="text-body-2-semibold">{branch.title}</p>
                <p className="text-muted-foreground mt-1.5 text-body-2-regular">{branch.lead}</p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {members.map((row) => (
                    <TokenChip
                      key={row.cssVar}
                      row={row}
                      hex={hexes[row.name] ?? ''}
                      partner={partnerOf(row.name)}
                    />
                  ))}
                </div>
              </Card>
            )
          })}
        </div>
      </DocSection>

      <DocSection title="Hierarchy">
        <p className="text-muted-foreground text-body-2-regular">
          표면은 아래에서 위로 바탕, 구획, 구획 안 묶음, 떠 있는 것의 네 층이에요. 위 층일수록
          밝고, 라이트와 다크가 같은 방향이라 두 테마에서 같은 규칙을 써요. 같은 높이에 값이
          둘이면 층이 무너지므로, 새 면을 만들 때는 새 토큰을 만들기 전에 이 순서에서 자기
          높이를 찾아요.
        </p>
        <div className="rounded-lg border p-3">
          <Layer index={0} hexes={hexes} />
        </div>
        <p className="text-muted-foreground text-body-2-regular">
          위 상자는 실제 토큰으로 칠한 것이라 지금 테마의 층 차이를 그대로 보여 줘요. 바탕과
          구획은 선 없이 면의 밝기로만 갈려요(라이트 1.09:1, 다크 1.10:1). 테두리와 그림자는
          떠 있는 것에만 둬요.
        </p>
        <Card variant="surface" padding="none" className="gap-0 overflow-x-auto py-0">
          <table className="w-full text-left text-body-3-regular">
            <thead>
              <tr className="text-muted-foreground text-caption-1-regular">
                <th scope="col" className="px-3 py-2 text-caption-1-semibold">층</th>
                <th scope="col" className="px-3 py-2 text-caption-1-semibold">토큰</th>
                <th scope="col" className="px-3 py-2 text-caption-1-semibold">쓰는 곳</th>
              </tr>
            </thead>
            <tbody>
              {LAYERS.map((layer) => (
                <tr key={layer.name}>
                  <th scope="row" className="border-t px-3 py-2 text-body-3-semibold whitespace-nowrap">
                    {layer.layer}
                  </th>
                  <td className="border-t px-3 py-2 whitespace-nowrap">
                    <code className="text-body-3-regular font-mono">{layer.name}</code>
                  </td>
                  <td className="text-muted-foreground border-t px-3 py-2">{layer.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        <p className="text-muted-foreground text-body-2-regular">
          <code className="text-body-3-regular font-mono">card</code>와 <code className="text-body-3-regular font-mono">surface</code>는 같은 높이예요. <code className="text-body-3-regular font-mono">card</code>는 짝이
          되는 전경을 따로 가진 이름이라 구획에는 <code className="text-body-3-regular font-mono">card</code>를 써요.{' '}
          <code className="text-body-3-regular font-mono">background</code>는 층이 아니라 구획 안 컨트롤(입력칸, 선택칸, outline 버튼)의
          바닥이고, App Shell 없이 한 장으로 쓰는 화면의 바닥이에요. 다크에서{' '}
          <code className="text-body-3-regular font-mono">canvas</code>는 <code className="text-body-3-regular font-mono">background</code>와 같은 값이에요.
        </p>
        <p className="text-muted-foreground text-body-2-semibold">테두리가 남는 곳</p>
        <ul className="text-muted-foreground flex list-disc flex-col gap-1 pl-6 text-body-2-regular">
          {BORDERS_KEPT.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="text-muted-foreground text-body-2-semibold">테두리가 없어지는 곳</p>
        <ul className="text-muted-foreground flex list-disc flex-col gap-1 pl-6 text-body-2-regular">
          {BORDERS_REMOVED.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="text-muted-foreground text-body-2-regular">
          표는 바탕 위에 바로 두지 않아요. 표와 페이지 줄을 variant <code className="text-body-3-regular font-mono">surface</code>,
          padding <code className="text-body-3-regular font-mono">none</code>인 Card 하나로 감싸 흰 구획 하나로 읽히게 해요. 자세한 쓰임은{' '}
          <Link to="/components/card" className="underline underline-offset-2">
            Card
          </Link>
          에 있어요.
        </p>
        <p className="text-muted-foreground text-body-2-regular">
          <code className="text-body-3-regular font-mono">canvas</code>의 라이트 값은 <code className="text-body-3-regular font-mono">accent</code>와 같아요. 바탕 위에{' '}
          <code className="text-body-3-regular font-mono">accent</code>로 hover를 그리는 컨트롤(ghost 버튼 등)을 바로 두면 hover가 보이지
          않아요. 바탕 위 컨트롤은 outline으로 두거나 구획 안에 둬요.
        </p>
      </DocSection>

      <DocSection title="Pairing">
        <p className="text-muted-foreground text-body-2-regular">
          배경 토큰을 쓰면 글자색은 그 배경의 짝을 써요. 짝은 이름으로 찾아요. 배경 이름 뒤에 <code className="text-body-3-regular font-mono">-foreground</code>를 붙인 토큰이 있으면 그것이 짝이에요.
          아래 목록은 지금 정의된 토큰 이름에서 그렇게 찾아낸 것이에요.
        </p>
        <Card variant="surface" padding="none" className="gap-0 overflow-x-auto py-0">
          <table className="w-full text-left text-body-3-regular">
            <thead>
              <tr className="text-muted-foreground text-caption-1-regular">
                <th scope="col" className="px-3 py-2 text-caption-1-semibold">Background</th>
                <th scope="col" className="px-3 py-2 text-caption-1-semibold">Foreground</th>
                <th scope="col" className="px-3 py-2 text-caption-1-semibold">Background HEX</th>
                <th scope="col" className="px-3 py-2 text-caption-1-semibold">Foreground HEX</th>
              </tr>
            </thead>
            <tbody>
              {pairs.map((row) => {
                const pair = pairOf(row.name)!
                return (
                  <tr key={row.cssVar}>
                    <th scope="row" className="border-t px-3 py-2 text-body-3-semibold whitespace-nowrap">
                      <span className="flex items-center gap-2">
                        <span
                          className="size-4 shrink-0 rounded-sm border"
                          style={{ background: `var(${row.cssVar})` }}
                          aria-hidden
                        />
                        {row.name}
                      </span>
                    </th>
                    <td className="text-muted-foreground border-t px-3 py-2 whitespace-nowrap">{pair}</td>
                    <td className="text-muted-foreground border-t px-1.5 py-1">
                      {hexes[row.name] && <CopyValue value={hexes[row.name]} className="text-caption-1-regular" />}
                    </td>
                    <td className="text-muted-foreground border-t px-1.5 py-1">
                      {hexes[pair] && <CopyValue value={hexes[pair]} className="text-caption-1-regular" />}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </Card>
        <p className="text-muted-foreground text-body-2-regular">
          짝을 어기면 대비가 무너져요. 아래 두 예시의 배경은 같고 글자색만 달라요.
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          <ExampleFrame kind="do">
            <div className="bg-primary text-primary-foreground rounded-md px-3 py-2 text-body-2-regular">
              변경 사항 저장
            </div>
            <p className="text-muted-foreground mt-2 text-caption-1-regular">
              bg-primary 위에 text-primary-foreground
            </p>
          </ExampleFrame>
          <ExampleFrame kind="dont">
            <div className="bg-primary text-muted-foreground rounded-md px-3 py-2 text-body-2-regular">
              변경 사항 저장
            </div>
            <p className="text-muted-foreground mt-2 text-caption-1-regular">
              bg-primary 위에 text-muted-foreground
            </p>
          </ExampleFrame>
        </div>
        <p className="text-muted-foreground text-body-2-regular">
          <code className="text-body-3-regular font-mono">muted-foreground</code>는 <code className="text-body-3-regular font-mono">background</code> 위에서 대비를 맞춘 색이라
          다른 배경 위로 옮기면 그 대비가 그대로 따라오지 않아요. 배경을 바꾸면 글자색도
          함께 바꿔요.
        </p>
      </DocSection>

      <DocSection title="Status colors">
        <p className="text-muted-foreground text-body-2-regular">
          상태 색은 뜻이 정해져 있어요. 뜻과 다르게 쓰면 그 색이 나올 때마다 사용자가 뜻을
          다시 확인해야 하고, 결국 색을 읽지 않게 돼요.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {rows
            .filter((row) => row.name in STATUS_MEANING)
            .map((row) => {
              const meaning = STATUS_MEANING[row.name]
              return (
                <Card key={row.cssVar} variant="surface" className="gap-0 p-4">
                  <div className="flex items-center gap-2">
                    <span
                      className="size-5 shrink-0 rounded border"
                      style={{ background: `var(${row.cssVar})` }}
                      aria-hidden
                    />
                    <code className="text-body-3-regular font-mono">{row.name}</code>
                    <span className="text-muted-foreground text-caption-1-regular">{hexes[row.name]}</span>
                  </div>
                  {meaning && (
                    <>
                      <p className="text-muted-foreground mt-2.5 text-body-2-regular">{meaning.when}</p>
                      <p className="text-muted-foreground mt-1.5 text-caption-1-regular">{meaning.not}</p>
                    </>
                  )}
                </Card>
              )
            })}
        </div>
        <p className="text-muted-foreground text-body-2-regular">
          상태 색을 장식으로 쓰지 않아요. 숫자를 돋보이게 하려고 <code className="text-body-3-regular font-mono">success</code>를 얹으면
          그 숫자가 성공을 뜻하는 것으로 읽혀요. 색이 뜻을 잃으면 진짜 성공을 알려야 할 때
          아무도 알아채지 못해요. 상태는 색만으로 알리지 않고 문장이나 아이콘을 함께 둬요.
        </p>
      </DocSection>

      <DocSection title="Guidelines">
        <DoDont
          do={[
            '배경 토큰을 쓰면 그 짝이 되는 Foreground를 함께 써요',
            '새 면은 Hierarchy에서 자기 높이를 먼저 찾아요',
            'canvas 바탕 위 구획은 테두리 대신 Card surface의 면으로 갈라요',
            '상태 색은 사건이 그 뜻을 정할 때만 써요',
            '한 화면의 주 동작은 primary 하나로 유지해요',
          ]}
          dont={[
            '배경과 Foreground를 다른 짝에서 가져와 섞지 않아요',
            '이미 층이 있는 높이에 새 Surface 토큰을 만들지 않아요',
            '표를 canvas 바탕 위에 바로 두지 않아요',
            'success나 warning을 장식으로 쓰지 않아요',
            'annotation을 제품 UI에 쓰지 않아요',
          ]}
        />
      </DocSection>
    </DocPage>
  )
}
