import { Link } from 'react-router'
import { DocPage, DocSection } from '@/components/docs/DocPage'
import { flattenDocs, sections } from '@/components/layout/nav-config'
import { patternStats } from '@/data/patterns'
import { componentStats } from '@/data/registry'
import { sectionRole } from '@/routes/get-started/section-roles'
import { SITE_NAME, SITE_SUBTITLE } from '@/data/site'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { CodeBlock } from '@/components/ui/code-block'
import { bundleInstallCommand } from '@/data/component-install'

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
                  문서 {flattenDocs(section.items).length}개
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
              <strong className="text-display-1-semibold">{components.total}</strong>
              <p className="text-muted-foreground mt-1 text-caption-1-regular">
                컴포넌트, 그중 {components.verified}개를 눈으로 확인했어요
              </p>
            </Card>
          </li>
          <li className="flex">
            <Card variant="surface" className="w-full gap-0 p-4">
              <strong className="text-display-1-semibold">{patterns.total}</strong>
              <p className="text-muted-foreground mt-1 text-caption-1-regular">
                패턴, 그중 {patterns.verified}개를 눈으로 확인했어요
              </p>
            </Card>
          </li>
          <li className="flex">
            <Card variant="surface" className="w-full gap-0 p-4">
              <strong className="text-display-1-semibold">
                {sections.reduce((n, s) => n + flattenDocs(s.items).length, 0)}
              </strong>
              <p className="text-muted-foreground mt-1 text-caption-1-regular">문서</p>
            </Card>
          </li>
        </ul>
      </DocSection>
    </DocPage>
  )
}
