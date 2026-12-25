import { Link } from 'react-router'
import { DocPage, DocSection } from '@/components/docs/DocPage'
import { sectionCounts, sections, totalDocCount, type NavSection } from '@/components/layout/nav-config'
import { componentStats, components as allComponents, type ComponentStatus } from '@/data/registry'
import { patternStats, patterns as allPatterns } from '@/data/patterns'
import { sectionRole } from '@/routes/get-started/section-roles'
import { SITE_NAME, SITE_SUBTITLE } from '@/data/site'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { CodeBlock } from '@/components/ui/code-block'
import { bundleInstallCommand } from '@/data/component-install'

/*
 * 상태 값의 뜻과 바뀌는 조건. 값 이름은 registry.ts의 ComponentStatus와 같고, 패턴도
 * 같은 눈금을 쓴다. 개수는 표를 그릴 때 registry와 patterns에서 센다.
 */
const STATUS_ROWS: { value: ComponentStatus; meaning: string; next: string }[] = [
  { value: 'draft', meaning: '구현이나 문서를 다듬는 중이에요. 이름과 속성이 바뀔 수 있어요.', next: '구현과 문서의 절이 다 채워지면 review로 올려요.' },
  { value: 'review', meaning: '구현과 문서는 갖췄고 확인을 기다려요. 써도 되지만 속성이 바뀔 수 있어요.', next: '속성과 지침을 더 바꿀 일이 없다고 확인되면 stable로 올려요.' },
  { value: 'stable', meaning: '이름과 속성을 지키는 단계예요. 소비 프로젝트에서 그대로 써요.', next: '바꿀 일이 생기면 Updates에 적고, 대신 쓸 것이 생기면 deprecated로 내려요.' },
  { value: 'deprecated', meaning: '새 화면에서는 쓰지 않아요. 대신 쓸 것을 문서에 적어요.', next: '쓰는 곳이 없어지면 레지스트리에서 빼요.' },
]

/*
 * 섹션 카드의 숫자. Components와 Patterns는 Status 카드와 같은 대상(컴포넌트, 패턴)으로
 * 세고, 나머지 섹션은 Overview를 포함한 문서 수로 센다. 모두 sectionCounts 하나에서 나온다.
 */
function subjectCount(sectionId: string): number {
  const section = sections.find((item) => item.id === sectionId)
  return section ? sectionCounts(section).subjects : 0
}

function cardCount(section: NavSection): string {
  const { docs, subjects } = sectionCounts(section)
  if (section.id === 'components') return `컴포넌트 ${subjects}개`
  if (section.id === 'patterns') return `패턴 ${subjects}개`
  return `문서 ${docs}개`
}

export function GetStartedOverview() {
  const components = componentStats()
  const patterns = patternStats()

  return (
    <DocPage
      title={SITE_NAME}
      description={`${SITE_SUBTITLE}이에요. 어드민 화면을 만드는 컴포넌트와 규칙이자, 그것이 제대로 서 있는지 눈으로 확인하는 작업대예요.`}
      lead={
        /*
         * 처음 온 사람이 가장 먼저 찾는 것은 받는 명령과 둘러볼 곳이다. 절을 읽기 전에
         * 손이 닿게 머리 바로 아래에 둔다. 숫자는 registry.ts에서 센다.
         */
        <div className="flex max-w-2xl flex-col gap-3 pt-2">
          <CodeBlock code={bundleInstallCommand('adminds')} copyLabel="설치 명령 복사" />
          <p className="text-muted-foreground text-caption-1-regular">
            토큰과 컴포넌트 {components.total}개를 한 줄로 받아요. 요건과 하나씩 받는 법은{' '}
            <Link to="/get-started/install" className="underline underline-offset-2">
              Install
            </Link>
            에 있어요.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button asChild>
              <Link to="/components">Components 보기</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/foundations">Foundations 보기</Link>
            </Button>
          </div>
        </div>
      }
    >
      <DocSection title="Overview">
        <p className="text-muted-foreground text-body-2-regular">
          제품이 아니라 작업대예요. 컴포넌트를 실제 화면에 붙이기 전에 변형과 상태를 한자리에
          늘어놓고 눈으로 확인하는 곳이고, 확인을 마친 것을 다음 프로젝트로 가져가는 곳이에요.
        </p>
        <p className="text-muted-foreground text-body-2-regular">
          소비 프로젝트는 레지스트리에서 컴포넌트를 받아 쓰고, AI 에이전트는 이 문서를 읽고 화면을
          만들어요. 그래서 문서가 코드에 대해 사실만 말하는지를 계속 확인해요. 여기서는 문서가 곧
          제품이에요.
        </p>
      </DocSection>

      <DocSection title="Sections">
        <ul className="grid gap-4 sm:grid-cols-2">
          {sections.map((section) => (
            <li key={section.id} className="h-full">
              <Link
                to={section.to}
                className="bg-card hover:bg-accent/50 flex h-full flex-col rounded-lg p-4"
              >
                <strong className="text-body-2-semibold">{section.label}</strong>
                <p className="text-muted-foreground mt-1 text-caption-1-regular">{sectionRole[section.id]}</p>
                <span className="text-muted-foreground mt-2 block text-caption-1-regular">
                  {cardCount(section)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection title="Reading order">
        <p className="text-muted-foreground text-body-2-regular">
          순서가 있어요. Foundations가 바닥이에요. 색과 간격과 말투를 여기서 정하고, 그
          값이 모든 컴포넌트에 그대로 실려요.
        </p>
        <p className="text-muted-foreground text-body-2-regular">
          그 위에 Components가 서요. 부품 하나하나의 구조와 속성을 다루고, 값은 Foundations에서
          가져다 써요.
        </p>
        <p className="text-muted-foreground text-body-2-regular">
          Patterns가 그것들을 엮어요. 목록, 상세, 입력처럼 화면 단위의 규칙이라, 엮을 부품이
          없으면 쓸 수 없어요. 그래서 이 섹션이 가장 늦게 채워졌어요.
        </p>
      </DocSection>

      <DocSection title="Status">
        <ul className="grid gap-4 sm:grid-cols-3">
          <li className="flex">
            <Card variant="surface" className="w-full gap-0 p-4">
              <strong className="text-display-1-semibold">{subjectCount('components')}</strong>
              <p className="text-muted-foreground mt-1 text-caption-1-regular">
                컴포넌트, 그중 {components.verified}개를 눈으로 확인했어요
              </p>
            </Card>
          </li>
          <li className="flex">
            <Card variant="surface" className="w-full gap-0 p-4">
              <strong className="text-display-1-semibold">{subjectCount('patterns')}</strong>
              <p className="text-muted-foreground mt-1 text-caption-1-regular">
                패턴, 그중 {patterns.verified}개를 눈으로 확인했어요
              </p>
            </Card>
          </li>
          <li className="flex">
            <Card variant="surface" className="w-full gap-0 p-4">
              <strong className="text-display-1-semibold">
                {totalDocCount()}
              </strong>
              <p className="text-muted-foreground mt-1 text-caption-1-regular">문서</p>
            </Card>
          </li>
        </ul>
        <p className="text-muted-foreground text-body-2-regular">
          문서마다 제목 아래에 상태 값과 검증 여부가 함께 붙어요. 상태 값은 그 컴포넌트를 얼마나
          믿고 써도 되는지를, 검증은 문서의 예시를 실제 화면에서 눈으로 확인했는지를 말해요. 둘은
          따로 움직여요.
        </p>
        <Card variant="surface" padding="none" className="gap-0 py-0">
          <Table density="compact" label="상태 값의 뜻과 바뀌는 조건">
            <TableHeader>
              <TableRow>
                <TableHead>값</TableHead>
                <TableHead>뜻</TableHead>
                <TableHead>바뀌는 조건</TableHead>
                <TableHead numeric>컴포넌트</TableHead>
                <TableHead numeric>패턴</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {STATUS_ROWS.map((row) => (
                <TableRow key={row.value}>
                  <TableHead scope="row" className="text-foreground text-body-3-semibold">
                    <code className="text-body-3-regular font-mono">{row.value}</code>
                  </TableHead>
                  <TableCell className="min-w-48 whitespace-normal">{row.meaning}</TableCell>
                  <TableCell className="text-muted-foreground min-w-48 whitespace-normal">{row.next}</TableCell>
                  <TableCell numeric>{allComponents.filter((c) => c.status === row.value).length}</TableCell>
                  <TableCell numeric>{allPatterns.filter((p) => p.status === row.value).length}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
        <p className="text-muted-foreground text-body-2-regular">
          검증 완료는 문서의 Anatomy, Properties, 예시를 브라우저에서 라이트와 다크로 열어 화면과
          글이 맞는지 눈으로 확인했다는 뜻이에요. 검증 필요는 아직 그 확인을 하지 않았다는 뜻이라,
          stable이어도 문서의 예시가 실제 화면과 조금 다를 수 있어요. 확인을 마치면 검증 완료로
          바꾸고, 컴포넌트나 문서가 크게 바뀌면 다시 검증 필요로 돌려요. 지금 컴포넌트{' '}
          {components.total}개 중 {components.verified}개, 패턴 {patterns.total}개 중{' '}
          {patterns.verified}개가 검증 완료예요.
        </p>
      </DocSection>
    </DocPage>
  )
}
