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
import { Card } from '@/components/ui/card'

const COLOR_NAMES = parseRoleColorNames(tokensCss)

/** .dark 블록부터 시작하는 tokens.css — parseTokenValue는 먼저 온 선언을 읽으므로 다크 값은 여기서 찾는다 */
const DARK_CSS = tokensCss.slice(tokensCss.indexOf('.dark {'))

/**
 * 도식에서 쓰는 면과 글자색의 짝 셋. 기준은 skills/adminds-diagram/SKILL.md다.
 * 글자는 파랑과 빨강이 Palette 800(다크 200), 회색은 --foreground다.
 * Tailwind는 소스에 그대로 등장한 클래스만 생성하므로 클래스 이름을 문자열로 붙이지 않고
 * 전체를 적어 둔다.
 */
const DIAGRAM: { meaning: string; fill: string; text: { light: string; dark: string }; className: string }[] = [
  {
    meaning: '기준, 개선 후, 결론',
    fill: '--info-subtle',
    text: { light: '--blue-800', dark: '--blue-200' },
    className: 'bg-info-subtle text-blue-800 dark:text-blue-200',
  },
  {
    meaning: '문제, 개선 전, 원인',
    fill: '--destructive-subtle',
    text: { light: '--red-800', dark: '--red-200' },
    className: 'bg-destructive-subtle text-red-800 dark:text-red-200',
  },
  {
    meaning: '기본 카드',
    fill: '--neutral-subtle',
    text: { light: '--foreground', dark: '--foreground' },
    className: 'bg-neutral-subtle text-foreground',
  },
]

type DiagramHex = { fill: string; text: string }

/** 'var(--blue-100)'에서 '--blue-100'을 꺼낸다. 형식이 아니면 빈 문자열 */
function varName(value: string): string {
  return /^var\((--[\w-]+)\)$/.exec(value)?.[1] ?? ''
}

/**
 * 라이트와 다크 hex를 한꺼번에 구한다. 지금 테마와 무관하게 두 테마를 함께 보여야 하므로
 * 실측 대신 tokens.css에 적힌 선언(-subtle은 var(--blue-100) 등)을 읽는다. var()를 가리키면
 * 그 원시 값만 실측한다. Palette는 테마와 무관해 어느 테마에서 재도 같다.
 */
function useDiagramHex(): Record<string, { light: DiagramHex; dark: DiagramHex }> {
  const [hexes, setHexes] = useState<Record<string, { light: DiagramHex; dark: DiagramHex }>>({})

  useEffect(() => {
    const computed = getComputedStyle(document.documentElement)
    /* .dark에 없는 선언(Palette)은 :root 쪽 값을 그대로 쓴다 */
    const resolve = (css: string, name: string) => {
      const value = parseTokenValue(css, name) || parseTokenValue(tokensCss, name)
      const ref = varName(value)
      return toHex(ref ? computed.getPropertyValue(ref).trim() : value)
    }
    const next: Record<string, { light: DiagramHex; dark: DiagramHex }> = {}
    for (const { fill, text } of DIAGRAM) {
      next[fill] = {
        light: { fill: resolve(tokensCss, fill), text: resolve(tokensCss, text.light) },
        dark: { fill: resolve(DARK_CSS, fill), text: resolve(DARK_CSS, text.dark) },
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
      description="색은 blue-500 같은 원시 이름이 아니라 primary, destructive 같은 역할 이름으로 써요. 역할로 쓰면 라이트, 다크 전환과 브랜드 교체가 토큰 한 곳에서 끝나요."
    >
      <DocSection title="Overview">
        <p className="text-muted-foreground text-body-2-regular">
          역할 이름으로 색을 쓰는 규칙을 정해요. 개별 색상값의 원본은{' '}
          <Link to="/foundations/palette" className="underline underline-offset-2">
            Palette
          </Link>
          에서, 역할 사이의 위계는{' '}
          <Link to="/foundations/color-role" className="underline underline-offset-2">
            Color Role
          </Link>
          에서 다뤄요. 새 색이 필요하다고 느낄 때 먼저 이 문서에서 맞는 역할이 있는지 봐요.
          견본은 Color Role과 같은 분류(<code className="text-body-3-regular font-mono">classify</code>)로 묶어서, 두 문서가 같은 토큰을
          다르게 부르지 않아요.
        </p>
      </DocSection>

      {BRANCHES.map((branch) =>
        branch.id === 'doc' ? (
          <DocSection key={branch.id} title={branch.title}>
            <p className="text-muted-foreground text-body-2-regular">
              annotation 계열은 이 문서 사이트에서 주석을 그릴 때만 쓰는 문서 전용 갈래라 제품
              UI 역할이 아니에요. 여기서는 견본으로 다루지 않고,{' '}
              <Link to="/foundations/color-role" className="underline underline-offset-2">
                Color Role
              </Link>
              에서 따로 다뤄요.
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
        <p className="text-muted-foreground text-body-2-regular">
          문서와 블로그의 개념 도식에 쓰는 색이에요. 상자는 선 없이 면으로만 구분하고, 면과
          글자색을 아래 세 짝에서 함께 가져와요. 파랑과 빨강의 글자는 같은 색상의 Palette
          800(다크 200)이고, 면 위 대비는 라이트 8.0~8.4:1, 다크 11.8~11.9:1로 모두 AAA(7:1
          이상)이에요.
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {DIAGRAM.map((item) => (
            <div key={item.fill} className="flex flex-col gap-2">
              <div className={cn('flex h-20 items-center justify-center rounded-lg px-3', item.className)}>
                <span className="text-body-3-semibold">{item.meaning}</span>
              </div>
              <div className="flex flex-col gap-0.5 px-1.5 text-caption-1-regular">
                <code className="text-body-3-regular font-mono">{item.fill}</code>
                <span className="text-muted-foreground">
                  글자 <code className="text-body-3-regular font-mono">{item.text.light}</code>
                  {item.text.dark !== item.text.light && (
                    <>
                      , 다크 <code className="text-body-3-regular font-mono">{item.text.dark}</code>
                    </>
                  )}
                </span>
              </div>
            </div>
          ))}
        </div>
        <Card variant="surface" padding="none" className="gap-0 overflow-x-auto py-0">
          <table className="w-full text-left text-body-3-regular">
            <thead>
              <tr className="text-muted-foreground text-caption-1-regular">
                <th scope="col" rowSpan={2} className="px-3 py-2 align-bottom text-caption-1-semibold">MEANING</th>
                <th scope="colgroup" colSpan={2} className="border-l px-3 pt-2 text-caption-1-semibold">LIGHT</th>
                <th scope="colgroup" colSpan={2} className="border-l px-3 pt-2 text-caption-1-semibold">DARK</th>
              </tr>
              <tr className="text-muted-foreground text-caption-1-regular">
                <th scope="col" className="border-l px-3 pb-2 text-body-3-semibold">면</th>
                <th scope="col" className="px-3 pb-2 text-body-3-semibold">글자</th>
                <th scope="col" className="border-l px-3 pb-2 text-body-3-semibold">면</th>
                <th scope="col" className="px-3 pb-2 text-body-3-semibold">글자</th>
              </tr>
            </thead>
            <tbody>
              {DIAGRAM.map((item) => {
                const hex = diagramHex[item.fill]
                return (
                  <tr key={item.fill}>
                    <th scope="row" className="border-t px-3 py-2 text-body-3-semibold whitespace-nowrap">
                      {item.meaning}
                    </th>
                    {(['light', 'dark'] as const).map((theme) =>
                      (['fill', 'text'] as const).map((part, index) => (
                        <td
                          key={`${theme}-${part}`}
                          className={cn('text-muted-foreground border-t px-1.5 py-1', index === 0 && 'border-l')}
                        >
                          {hex?.[theme][part] && <CopyValue value={hex[theme][part]} className="text-caption-1-regular" />}
                        </td>
                      )),
                    )}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </Card>
        <ul className="text-muted-foreground flex list-disc flex-col gap-1 pl-5 text-body-2-regular">
          <li>한 장에 색상 계열은 기본 1, 최대 2이에요.</li>
          <li>강조는 한 장에 하나예요. 면과 글자색을 같이 바꾸고, 글자는 면 위에서 7:1 이상이에요.</li>
          <li>상자 선은 쓰지 않아요. 행 구분은 간격으로 해요.</li>
          <li>
            화살표는 흐름이 Z 순서를 벗어날 때만 쓰고, <code className="text-body-3-regular font-mono">--muted-foreground</code> 굵기 1.5로
            그려요.
          </li>
        </ul>
        <p className="text-muted-foreground text-body-2-regular">
          노랑(<code className="text-body-3-regular font-mono">warning</code>)과 보라(<code className="text-body-3-regular font-mono">annotation</code>)는 개념 도식에 쓰지 않아요.
          보라는 화면 캡처 위 주석용이에요. <code className="text-body-3-regular font-mono">-border</code> 토큰은 강조 1개와 빈 칸 윤곽에만
          쓰는 선이에요.
        </p>
        <p className="text-muted-foreground text-body-2-regular">
          기준 전체는 저장소의 <code className="text-body-3-regular font-mono">skills/adminds-diagram/SKILL.md</code>에 있어요.
        </p>
      </DocSection>

      <DocSection title="All tokens">
        <p className="text-muted-foreground text-body-2-regular">
          아래 값은 지금 적용된 테마에서 실측한 것이에요. 테마를 바꾸면 값도 바뀌어요.
        </p>
        <TokenTable rows={rows} />
      </DocSection>

      <DocSection title="Guidelines">
        <DoDont
          do={[
            '역할 토큰(primary, destructive)을 써요',
            '위험한 동작에는 destructive를 일관되게 써요',
            '상태를 색만으로 구분하지 않고 텍스트나 아이콘을 함께 둬요',
          ]}
          dont={[
            '컴포넌트에 hex 값을 직접 적지 않아요',
            '같은 의미에 화면마다 다른 색을 쓰지 않아요',
            'success와 destructive를 장식 목적으로 쓰지 않아요',
          ]}
        />
      </DocSection>
    </DocPage>
  )
}
