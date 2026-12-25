import { useState, type ReactNode } from 'react'
import { useSearchParams } from 'react-router'
import { Anatomy } from '@/components/docs/Anatomy'
import { CodeSection } from '@/components/docs/CodeSection'
import { AccessibilityList, RelatedList, WhenToUse } from '@/components/docs/ComponentGuide'
import { DocSelfContext } from '@/components/docs/doc-self'
import { DocPage, DocSection } from '@/components/docs/DocPage'
import { DocStatus } from '@/components/docs/DocStatus'
import { ExampleList } from '@/components/docs/ExampleList'
import { GuidelineBlock } from '@/components/docs/GuidelineBlock'
import { Playground } from '@/components/docs/Playground'
import { PropertyBlock, type PropertyRender, type RenderOptions } from '@/components/docs/PropertyBlock'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { playgroundCode } from '@/data/component-code'
import type { ComponentMeta } from '@/data/registry'

export type ComponentPageProps = {
  meta: ComponentMeta
  /** Anatomy 무대에 놓일 미리보기. 각 부위에 data-anatomy 속성이 있어야 한다 */
  preview: ReactNode
  /**
   * 축 이름 → 선택된 값을 받아 컴포넌트를 렌더링한다. Playground와 Properties의
   * 축 무대가 같은 함수를 부르므로, 이름이 필요한 컴포넌트는 두 번째 인자로
   * 오는 무대의 정체(RenderContext)를 그 이름에 넣어 자리마다 갈라 준다.
   */
  render: PropertyRender
  /** 이 컴포넌트에만 필요한 섹션 */
  extraSections?: { title: string; node: ReactNode }[]
  /** guideline의 do/don't 예시를 주입한다 */
  renderGuidelineExample?: (guidelineId: string, kind: 'do' | 'dont') => ReactNode
  /** usage·cases 항목의 예시를 주입한다 */
  renderExample?: (exampleId: string) => ReactNode
  /**
   * Playground에서 고른 옵션의 JSX를 문자열로 돌려준다. 주지 않으면 Web 탭의 사용 예에
   * 고른 옵션을 넣어 만든다(playgroundCode). Button처럼 옵션이 조합으로 그려지는 문서만 준다.
   */
  renderCode?: (options: RenderOptions) => string
}

/** 주소의 ?tab= 값. Design은 기본이라 주소에 남기지 않는다 */
const WEB_TAB = 'web'

export function ComponentPage({
  meta,
  preview,
  render,
  extraSections = [],
  renderGuidelineExample,
  renderExample,
  renderCode,
}: ComponentPageProps) {
  /*
   * 지금 탭은 주소(?tab=web)가 쥔다. 새로 고침이나 링크 공유 때 같은 탭이 열리고,
   * 목차는 주소가 바뀌면 다시 모으므로 지금 보이는 탭의 절만 담는다. 해시(#절)는
   * 목차가 이미 절 이동에 쓰고 있어 탭에는 쓰지 않는다.
   */
  const [searchParams, setSearchParams] = useSearchParams()
  const tab = searchParams.get('tab') === WEB_TAB ? WEB_TAB : 'design'
  const changeTab = (next: string) => {
    setSearchParams(
      (prev) => {
        const params = new URLSearchParams(prev)
        if (next === WEB_TAB) params.set('tab', WEB_TAB)
        else params.delete('tab')
        return params
      },
      { replace: true, preventScrollReset: true },
    )
  }

  /*
   * Design 탭과 Web 탭의 놀이터는 같은 조합을 보인다. 탭 내용은 보이지 않을 때
   * 내려가므로(Radix 기본) 고른 값은 탭 바깥인 여기서 쥔다. 아무것도 고르기
   * 전에는 비워 두고 놀이터가 자기 첫 값을 쓴다.
   */
  const [playgroundOptions, setPlaygroundOptions] = useState<RenderOptions>()

  /*
   * Design 탭의 절 순서. 고르는 기준(When to use)이 맨 앞, 생김새(Anatomy, Playground,
   * Properties), 규칙(Guidelines), 실제 화면(Usage, Cases), 문서 고유 절, 그리고
   * 접근성(Accessibility)과 다음에 볼 곳(Related)이 맨 뒤에 온다. 패턴 문서도 같은 순서 규칙을 쓴다.
   */
  const designSections = (
    <>
      <DocSection title="When to use">
        <WhenToUse use={meta.whenToUse} avoid={meta.whenNotToUse} />
      </DocSection>

      {meta.anatomy.length > 0 && (
        <DocSection title="Anatomy">
          <Anatomy meta={meta} preview={preview} />
        </DocSection>
      )}

      <DocSection title="Playground">
        <Playground
          meta={meta}
          render={render}
          options={playgroundOptions}
          onOptionsChange={setPlaygroundOptions}
        />
      </DocSection>

      {meta.properties.length > 0 && (
        <DocSection title="Properties">
          <div className="flex flex-col gap-10 md:gap-12">
            {meta.properties.map((property) => (
              <PropertyBlock key={property.name} meta={meta} property={property} render={render} />
            ))}
          </div>
        </DocSection>
      )}

      {meta.guidelines.length > 0 && (
        <DocSection title="Guidelines">
          <div className="flex flex-col gap-10 md:gap-12">
            {meta.guidelines.map((guideline) => (
              <GuidelineBlock key={guideline.id} guideline={guideline} renderExample={renderGuidelineExample} />
            ))}
          </div>
        </DocSection>
      )}

      {meta.usage.length > 0 && (
        <DocSection title="Usage">
          <ExampleList examples={meta.usage} renderExample={renderExample} />
        </DocSection>
      )}

      {meta.cases.length > 0 && (
        <DocSection title="Cases">
          <ExampleList examples={meta.cases} renderExample={renderExample} />
        </DocSection>
      )}

      {extraSections.map((section) => (
        <DocSection key={section.title} title={section.title}>
          {section.node}
        </DocSection>
      ))}

      <DocSection title="Accessibility">
        <AccessibilityList items={meta.accessibility} />
      </DocSection>

      {meta.related.length > 0 && (
        <DocSection title="Related">
          <RelatedList items={meta.related} />
        </DocSection>
      )}
    </>
  )

  /*
   * 탭 목록은 문서 머리 안, 상태 줄 아래에 선다(Anatomy 위). Tabs 뿌리가
   * 문서 전체를 감싸야 머리 안의 목록과 본문의 탭 내용이 한 묶음이 된다.
   * 보이지 않는 탭 내용은 내려가므로 본문에는 늘 탭 하나만 서고, 머리와
   * 그 사이는 DocPage의 절 간격을 그대로 쓴다. Design은 화면에서 무엇을
   * 언제 쓰는지, Web은 코드로 가져다 쓰는 법이다.
   */
  /*
   * Playground 코드 보기. 페이지가 renderCode를 주면 그것을, 아니면 Web 탭의 사용 예에
   * 고른 옵션을 넣은 코드를 쓴다. 어느 쪽도 없으면 코드 보기 없이 놀이터만 선다.
   */
  const codeFor = renderCode ?? ((options: RenderOptions) => playgroundCode(meta, options) ?? '')

  return (
    <DocSelfContext.Provider value={meta.id}>
      <Tabs value={tab} onValueChange={changeTab}>
        <DocPage
          title={meta.name}
          description={meta.purpose}
          meta={
            <>
              <DocStatus
                status={meta.status}
                addedIn={meta.addedIn}
                changedIn={meta.changedIn}
                verified={meta.verified}
              />
              <TabsList aria-label={`${meta.name} 문서 보기`} className="mt-4 w-full">
                <TabsTrigger value="design">Design</TabsTrigger>
                <TabsTrigger value={WEB_TAB}>Web</TabsTrigger>
              </TabsList>
            </>
          }
        >
          {/*
           * forceMount로 두 탭 내용의 틀을 늘 붙여 두고, 안의 절은 지금 탭일 때만
           * 그린다. Radix 기본처럼 틀째 붙였다 떼면 새 탭 내용이 한 번 더 그린
           * 뒤에야 나타나, 주소를 보고 절을 모으는 목차가 앞 탭의 절을 모았다.
           * 보이지 않는 틀은 data-[state=inactive]:hidden으로 가린다.
           */}
          <TabsContent
            forceMount
            value="design"
            className="flex flex-col gap-16 pt-0 data-[state=inactive]:hidden md:gap-20"
          >
            {tab === 'design' && designSections}
          </TabsContent>
          <TabsContent
            forceMount
            value={WEB_TAB}
            className="flex flex-col gap-16 pt-0 data-[state=inactive]:hidden md:gap-20"
          >
            {tab === WEB_TAB && (
              <CodeSection
                meta={meta}
                playground={
                  <Playground
                    meta={meta}
                    render={render}
                    renderCode={codeFor}
                    options={playgroundOptions}
                    onOptionsChange={setPlaygroundOptions}
                  />
                }
              />
            )}
          </TabsContent>
        </DocPage>
      </Tabs>
    </DocSelfContext.Provider>
  )
}
