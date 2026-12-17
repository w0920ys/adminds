import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import tokensCss from '@/styles/tokens.css?raw'
import { CopyValue } from '@/components/docs/CopyValue'
import { DocPage, DocSection } from '@/components/docs/DocPage'
import { DoDont } from '@/components/docs/DoDont'
import { Swatch } from '@/components/docs/Swatch'
import { TokenTable } from '@/components/docs/TokenTable'
import { BRANCHES, classify } from '@/routes/foundations/ColorRolePage'
import { toHex } from '@/lib/color'
import { parseRoleColorNames, parseTokenValue, readTokens, type TokenRow } from '@/lib/tokens'
import { cn } from '@/lib/utils'

const COLOR_NAMES = parseRoleColorNames(tokensCss)

/** .dark 블록부터 시작하는 tokens.css — parseTokenValue는 먼저 온 선언을 읽으므로 다크 값은 여기서 찾는다 */
const DARK_CSS = tokensCss.slice(tokensCss.indexOf('.dark {'))

/**
 * 도식에서 쓰는 뜻 다섯. 면은 -subtle, 선은 -border, 글자는 Palette 800(다크 200)이다.
 * Tailwind는 소스에 그대로 등장한 클래스만 생성하므로 클래스 이름을 문자열로 붙이지 않고
 * 전체를 적어 둔다.
 */
const DIAGRAM: { meaning: string; token: string; hue: string; className: string }[] = [
  {
    meaning: '문제 · 개선 전',
    token: 'destructive',
    hue: 'red',
    className: 'bg-destructive-subtle border-destructive-border text-red-800 dark:text-red-200',
  },
  {
    meaning: '기준 · 개선 후',
    token: 'info',
    hue: 'blue',
    className: 'bg-info-subtle border-info-border text-blue-800 dark:text-blue-200',
  },
  {
    meaning: '확인 질문',
    token: 'warning',
    hue: 'amber',
    className: 'bg-warning-subtle border-warning-border text-amber-800 dark:text-amber-200',
  },
  {
    meaning: '문서 주석',
    token: 'annotation',
    hue: 'violet',
    className: 'bg-annotation-subtle border-annotation-border text-violet-800 dark:text-violet-200',
  },
  {
    meaning: '중립',
    token: 'neutral',
    hue: 'neutral',
    className: 'bg-neutral-subtle border-neutral-border text-neutral-800 dark:text-neutral-200',
  },
]

type DiagramHex = { fill: string; stroke: string; text: string }

/** 'var(--blue-100)'에서 '--blue-100'을 꺼낸다. 형식이 아니면 빈 문자열 */
function varName(value: string): string {
  return /^var\((--[\w-]+)\)$/.exec(value)?.[1] ?? ''
}

/**
 * 라이트·다크 hex를 한꺼번에 구한다. 지금 테마와 무관하게 두 테마를 함께 보여야 하므로
 * 실측 대신 tokens.css에 적힌 대응(-subtle → var(--blue-100) 등)을 읽고, 그 원시 값만
 * 실측한다 — Palette는 테마와 무관해 어느 테마에서 재도 같다.
 */
function useDiagramHex(): Record<string, { light: DiagramHex; dark: DiagramHex }> {
  const [hexes, setHexes] = useState<Record<string, { light: DiagramHex; dark: DiagramHex }>>({})

  useEffect(() => {
    const computed = getComputedStyle(document.documentElement)
    const raw = (name: string) => toHex(computed.getPropertyValue(name).trim())
    const next: Record<string, { light: DiagramHex; dark: DiagramHex }> = {}
    for (const { token, hue } of DIAGRAM) {
      next[token] = {
        light: {
          fill: raw(varName(parseTokenValue(tokensCss, `--${token}-subtle`))),
          stroke: raw(varName(parseTokenValue(tokensCss, `--${token}-border`))),
          text: raw(`--${hue}-800`),
        },
        dark: {
          fill: raw(varName(parseTokenValue(DARK_CSS, `--${token}-subtle`))),
          stroke: raw(varName(parseTokenValue(DARK_CSS, `--${token}-border`))),
          text: raw(`--${hue}-200`),
        },
      }
    }
    setHexes(next)
  }, [])

  return hexes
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

export function ColorPage() {
  const rows = useMeasuredTokens(COLOR_NAMES)
  const diagramHex = useDiagramHex()

  return (
    <DocPage
      title="Color"
      description="색은 blue-500 같은 원시 이름이 아니라 primary·destructive 같은 역할 이름으로 씁니다. 역할로 쓰면 라이트·다크 전환과 브랜드 교체가 토큰 한 곳에서 끝납니다."
    >
      <DocSection title="Overview">
        <p className="text-muted-foreground text-16">
          역할 이름으로 색을 쓰는 규칙을 정합니다. 개별 색상값의 원본은{' '}
          <Link to="/foundations/palette" className="underline underline-offset-2">
            Palette
          </Link>
          에서, 역할 사이의 위계는{' '}
          <Link to="/foundations/color-role" className="underline underline-offset-2">
            Color Role
          </Link>
          에서 다룹니다. 새 색이 필요하다고 느낄 때 먼저 이 문서에서 맞는 역할이 있는지 봅니다.
          견본은 Color Role과 같은 분류(<code>classify</code>)로 묶어서, 두 문서가 같은 토큰을
          다르게 부르지 않습니다.
        </p>
      </DocSection>

      {BRANCHES.map((branch) =>
        branch.id === 'doc' ? (
          <DocSection key={branch.id} title={branch.title}>
            <p className="text-muted-foreground text-16">
              annotation 계열은 이 문서 사이트에서 주석을 그릴 때만 쓰는 문서 전용 갈래라 제품
              UI 역할이 아닙니다. 여기서는 견본으로 다루지 않고,{' '}
              <Link to="/foundations/color-role" className="underline underline-offset-2">
                Color Role
              </Link>
              에서 따로 다룹니다.
            </p>
          </DocSection>
        ) : (
          <DocSection key={branch.id} title={branch.title}>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {rows
                .filter((row) => classify(row.name) === branch.id)
                .map((row) => (
                  <Swatch key={row.cssVar} row={row} />
                ))}
            </div>
          </DocSection>
        ),
      )}

      <DocSection title="도식">
        <p className="text-muted-foreground text-16">
          문서와 블로그의 도식(흐름도·비교도·주석 상자)에 쓰는 색입니다. 도식의 색은 꾸밈이
          아니라 뜻이라서, 아래 다섯 뜻 밖의 색을 즉석에서 고르지 않습니다. 한 상자는
          면(<code>-subtle</code>) · 선(<code>-border</code>) · 글자 세 가지를 같은 뜻에서
          가져옵니다. 면과 선은 상태 토큰의 짝이고, 글자는 같은 색상의 Palette 800(다크
          200)입니다. 면 위 글자 대비는 라이트 8.0~8.4:1, 다크 11.8~11.9:1로 모두 AAA(7:1 이상)입니다.
        </p>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {DIAGRAM.map((item) => (
            <div key={item.token} className="flex flex-col gap-2">
              <div className={cn('flex h-20 items-center justify-center rounded-lg border-2 px-3', item.className)}>
                <span className="text-14 font-semibold">{item.meaning}</span>
              </div>
              <div className="flex flex-col gap-0.5 px-1.5 text-12">
                <code>{item.token}</code>
                <span className="text-muted-foreground">글자 {item.hue}-800</span>
                <span className="text-muted-foreground">다크 글자 {item.hue}-200</span>
              </div>
            </div>
          ))}
        </div>
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-left text-14">
            <thead>
              <tr className="text-muted-foreground text-12 tracking-widest">
                <th scope="col" rowSpan={2} className="px-3 py-2 align-bottom font-bold">MEANING</th>
                <th scope="colgroup" colSpan={3} className="border-l px-3 pt-2 font-bold">LIGHT</th>
                <th scope="colgroup" colSpan={3} className="border-l px-3 pt-2 font-bold">DARK</th>
              </tr>
              <tr className="text-muted-foreground text-12">
                <th scope="col" className="border-l px-3 pb-2 font-medium">면</th>
                <th scope="col" className="px-3 pb-2 font-medium">선</th>
                <th scope="col" className="px-3 pb-2 font-medium">글자</th>
                <th scope="col" className="border-l px-3 pb-2 font-medium">면</th>
                <th scope="col" className="px-3 pb-2 font-medium">선</th>
                <th scope="col" className="px-3 pb-2 font-medium">글자</th>
              </tr>
            </thead>
            <tbody>
              {DIAGRAM.map((item) => {
                const hex = diagramHex[item.token]
                return (
                  <tr key={item.token}>
                    <th scope="row" className="border-t px-3 py-2 font-medium whitespace-nowrap">
                      {item.meaning}
                      <span className="text-muted-foreground ml-2 text-12 font-normal">{item.token}</span>
                    </th>
                    {(['light', 'dark'] as const).map((theme) =>
                      (['fill', 'stroke', 'text'] as const).map((part, index) => (
                        <td
                          key={`${theme}-${part}`}
                          className={cn('text-muted-foreground border-t px-1.5 py-1', index === 0 && 'border-l')}
                        >
                          {hex?.[theme][part] && <CopyValue value={hex[theme][part]} className="text-12" />}
                        </td>
                      )),
                    )}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <p className="text-muted-foreground text-16">
          Tailwind를 쓰지 않는 도식 HTML에서는 <code>tokens.css</code>를 들이고 CSS 변수로
          씁니다 — 면 <code className="whitespace-nowrap">var(--destructive-subtle)</code>, 선{' '}
          <code className="whitespace-nowrap">var(--destructive-border)</code>, 글자 <code className="whitespace-nowrap">var(--red-800)</code>처럼 적습니다.
          면과 선은 <code>.dark</code> 아래에서 저절로 다크 값으로 바뀌지만, 글자는 원시 값이라
          다크에서는 <code className="whitespace-nowrap">var(--red-200)</code>으로 직접 바꿉니다. 문서 주석(violet)은 제품
          UI에 쓰지 않는 <code>annotation</code> 갈래라 도식과 문서 안에서만 씁니다.
        </p>
        <p className="text-muted-foreground text-16">
          크기, 글자, 선, 화살표, 번호까지 담은 도식 기준 전체는 저장소의{' '}
          <code>skills/adminds-diagram/SKILL.md</code>에 있습니다.
        </p>
      </DocSection>

      <DocSection title="All tokens">
        <p className="text-muted-foreground text-16">
          아래 값은 지금 적용된 테마에서 실측한 것입니다. 테마를 바꾸면 값도 바뀝니다.
        </p>
        <TokenTable rows={rows} />
      </DocSection>

      <DocSection title="Guidelines">
        <DoDont
          do={[
            '역할 토큰(primary, destructive)을 쓴다',
            '위험한 동작에는 destructive를 일관되게 쓴다',
            '상태를 색만으로 구분하지 않고 텍스트나 아이콘을 함께 둔다',
          ]}
          dont={[
            '컴포넌트에 hex 값을 직접 적지 않는다',
            '같은 의미에 화면마다 다른 색을 쓰지 않는다',
            'success와 destructive를 장식 목적으로 쓰지 않는다',
          ]}
        />
      </DocSection>
    </DocPage>
  )
}
