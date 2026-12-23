import { useState, type ReactNode } from 'react'
import { useSearchParams } from 'react-router'
import { Anatomy } from '@/components/docs/Anatomy'
import { CodeSection } from '@/components/docs/CodeSection'
import { DocPage, DocSection } from '@/components/docs/DocPage'
import { DocTextStylesContext } from '@/components/docs/doc-text'
import { DocStatus } from '@/components/docs/DocStatus'
import { ExampleList } from '@/components/docs/ExampleList'
import { GuidelineBlock } from '@/components/docs/GuidelineBlock'
import { Playground } from '@/components/docs/Playground'
import { PropertyBlock, type PropertyRender, type RenderOptions } from '@/components/docs/PropertyBlock'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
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
  /** Playground에서 고른 옵션의 JSX를 문자열로 돌려준다. 주면 Playground 아래에 코드가 보인다 */
  renderCode?: (options: RenderOptions) => string
  /**
   * 켜면 문서를 Design 탭(가이드)과 Web 탭(코드)으로 나눈다. 지금은 Button
   * 문서 하나에서 먼저 확인하는 중이라 페이지가 직접 고른다.
   */
  tabbed?: boolean
  /**
   * 켜면 함께 쓰는 문서 블록(Anatomy, Properties)이 문서용 글자 역할을 쓴다.
   * Button 문서에서 먼저 확인하는 중이라 페이지가 직접 고른다.
   */
  textStyles?: boolean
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
  tabbed = false,
  textStyles = false,
}: ComponentPageProps) {
  /*
   * 지금 탭은 주소(?tab=web)가 쥔다. 새로 고침이나 링크 공유 때 같은 탭이 열리고,
   * 목차는 주소가 바뀌면 다시 모으므로 지금 보이는 탭의 절만 담는다. 해시(#절)는
   * 목차가 이미 절 이동에 쓰고 있어 탭에는 쓰지 않는다.
   */
  const [searchParams, setSearchParams] = useSearchParams()
  const tab = tabbed && searchParams.get('tab') === WEB_TAB ? WEB_TAB : 'design'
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

  const designSections = (
    <>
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
    </>
  )

  if (tabbed) {
    /*
     * 탭 목록은 문서 머리 안, 상태 줄 아래에 선다(Anatomy 위). Tabs 뿌리가
     * 문서 전체를 감싸야 머리 안의 목록과 본문의 탭 내용이 한 묶음이 된다.
     * 보이지 않는 탭 내용은 내려가므로 본문에는 늘 탭 하나만 서고, 머리와
     * 그 사이는 DocPage의 절 간격을 그대로 쓴다. Design은 화면에서 무엇을
     * 언제 쓰는지, Web은 코드로 가져다 쓰는 법이다.
     */
    return (
      <DocTextStylesContext.Provider value={textStyles}>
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
             * 보이지 않는 틀은 Radix가 hidden으로 가린다.
             */}
            <TabsContent forceMount value="design" className="flex flex-col gap-16 pt-0 data-[state=inactive]:hidden md:gap-20">
              {tab === 'design' && designSections}
            </TabsContent>
            <TabsContent forceMount value={WEB_TAB} className="flex flex-col gap-16 pt-0 data-[state=inactive]:hidden md:gap-20">
              {tab === WEB_TAB && (
                <CodeSection
                  meta={meta}
                  placement="tab"
                  playground={
                    renderCode && (
                      <Playground
                        meta={meta}
                        render={render}
                        renderCode={renderCode}
                        options={playgroundOptions}
                        onOptionsChange={setPlaygroundOptions}
                      />
                    )
                  }
                />
              )}
            </TabsContent>
          </DocPage>
        </Tabs>
      </DocTextStylesContext.Provider>
    )
  }

  return (
    <DocTextStylesContext.Provider value={textStyles}>
      <DocPage
        title={meta.name}
        description={meta.purpose}
        meta={
          <DocStatus
            status={meta.status}
            addedIn={meta.addedIn}
            changedIn={meta.changedIn}
            verified={meta.verified}
          />
        }
      >
        {/*
         * 빈 절은 렌더링하지 않는다. Properties가 없는 Tooltip처럼, 축을
         * 정직하게 보일 수 없어 비워 둔 절이 '이 컴포넌트는 이 축이
         * 없다'가 아니라 '문서가 덜 채워졌다'로 읽히기 때문이다 —
         * 이 프로젝트가 계속 바로잡아 온 결함과 같은 종류다. 특정
         * 컴포넌트를 겨냥한 예외가 아니라 내용이 비면 절 자체가
         * 사라지는 일반 규칙이다.
         *
         * Anatomy는 preview 하나만으로는 판단하지 않는다 — meta.anatomy가
         * 비어 있다면 지시선을 그릴 부위 자체가 없다는 뜻이라 Anatomy도
         * 같은 규칙을 따른다(Toast처럼 부위 전체가 포털이라 무대 안에서
         * 보일 수 없는 경우가 그렇다).
         */}
        {meta.anatomy.length > 0 && (
          <DocSection title="Anatomy">
            <Anatomy meta={meta} preview={preview} />
          </DocSection>
        )}

        <DocSection title="Playground">
          <Playground meta={meta} render={render} renderCode={renderCode} />
        </DocSection>

        {/*
         * Code는 Playground 바로 뒤에 둔다. 놀이터에서 조합을 고른 사람이 다음에
         * 찾는 것이 그 조합을 받아 쓰는 법이라서다. meta.code가 없는 문서에서는
         * 빈 절 규칙대로 절 자체가 없다.
         */}
        {meta.code && (
          <DocSection title="Code">
            <CodeSection meta={meta} />
          </DocSection>
        )}

        {meta.properties.length > 0 && (
          <DocSection title="Properties">
            <div className="flex flex-col gap-10 md:gap-12">
              {meta.properties.map((property) => (
                <PropertyBlock
                  key={property.name}
                  meta={meta}
                  property={property}
                  render={render}
                />
              ))}
            </div>
          </DocSection>
        )}

        {meta.guidelines.length > 0 && (
          <DocSection title="Guidelines">
            <div className="flex flex-col gap-10 md:gap-12">
              {meta.guidelines.map((guideline) => (
                <GuidelineBlock
                  key={guideline.id}
                  guideline={guideline}
                  renderExample={renderGuidelineExample}
                />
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
      </DocPage>
    </DocTextStylesContext.Provider>
  )
}
