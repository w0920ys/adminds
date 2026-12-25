import { Link } from 'react-router'
import { DocPage, DocSection } from '@/components/docs/DocPage'
import { DoDont } from '@/components/docs/DoDont'
import { cn } from '@/lib/utils'
import { Card } from '@/components/ui/card'

/**
 * Tailwind v4 기본값 그대로다 — 이 저장소는 breakpoint를 커스텀하지
 * 않는다(tokens.css에 --breakpoint-* 없음, tailwind.config 파일 자체가
 * 없음). 표의 순서는 작은 것부터다.
 */
const BREAKPOINTS = [
  { prefix: 'sm', minWidth: '40rem (640px)' },
  { prefix: 'md', minWidth: '48rem (768px)' },
  { prefix: 'lg', minWidth: '64rem (1024px)' },
  { prefix: 'xl', minWidth: '80rem (1280px)' },
  { prefix: '2xl', minWidth: '96rem (1536px)' },
]

/*
 * 이 문서 사이트 자신도 App Shell 소비자다. layout/SiteLayout.tsx가
 * ui/app-shell.tsx의 header 배치를 그대로 쓰므로, 왼쪽 메뉴(md:w-56=224px)가
 * 소비 프로젝트와 같은 이유로 md부터 콘텐츠 실폭을 줄인다. 그래서 GRID_RECIPES는 이
 * 사이트 자신의 카드 목록(DoDont·ExampleList·ComponentsIndex 등)과
 * 설치형 App Shell을 쓰는 소비 프로젝트(momeokji-admin) 양쪽에 같은
 * 이름으로 적용된다 — 하나의 규칙이지 두 개가 아니다. spans의 합은
 * 항상 12 — RecipeBar가 그 비율 그대로 막대를 그린다.
 */
const GRID_RECIPES = [
  {
    name: 'Full',
    classes: 'col-span-1 sm:col-span-2 lg:col-span-12',
    spans: [12],
    usage: '표, 긴 카드, 늘 한 줄 전체',
  },
  {
    name: 'Half',
    classes: 'col-span-1 sm:col-span-1 lg:col-span-6',
    spans: [6, 6],
    usage: '설정 카드 2개처럼 sm부터 2-up. 가벼운 카드는 이 사이트도 sm부터 써요(DoDont, PatternsOverview, ComponentsIndex)',
  },
  {
    name: 'Third',
    classes: 'col-span-1 sm:col-span-2 lg:col-span-4',
    spans: [4, 4, 4],
    usage: '차트 카드는 lg 전까지 풀와이드로 쌓여요. 숫자, 아이콘처럼 가벼운 카드는 이 사이트도 sm부터 써요(Iconography, Voice and Tone)',
  },
  {
    name: 'Quarter',
    classes: 'col-span-1 sm:col-span-1 lg:col-span-3',
    spans: [3, 3, 3, 3],
    usage: '차트, 설명이 딸린 Metric Card, 정보량이 있는 4-up',
  },
  {
    name: 'Sixth',
    classes: 'col-span-1 sm:col-span-1 lg:col-span-2',
    spans: [2, 2, 2, 2, 2, 2],
    usage: '숫자만 있는 저정보량 카드, KPI 타일처럼 6-up',
  },
  {
    name: 'Two-thirds + One-third',
    classes: 'lg:col-span-8 그리고 lg:col-span-4 (둘 다 col-span-1 sm:col-span-2)',
    spans: [8, 4],
    usage: '차트+도넛처럼 무게가 다른 카드 2개를 짝지어요',
  },
] as const

/** 12칸 중 recipe가 차지하는 비율을 실제 grid로 그린 막대. 표의 텍스트
 * 설명을 눈으로 한 번 더 확인하는 용도다. */
function RecipeBar({ spans }: { spans: readonly number[] }) {
  return (
    <div className="grid grid-cols-12 gap-1" aria-hidden>
      {spans.map((span, i) => (
        <div
          key={i}
          className={cn('h-6 rounded', i % 2 === 0 ? 'bg-primary/70' : 'bg-primary/35')}
          style={{ gridColumn: `span ${span} / span ${span}` }}
        />
      ))}
    </div>
  )
}

/*
 * md에 별도 단계를 두지 않는 이유(LNB가 이미 224px를 먹는다)를 표만으로
 * 설명하면 와닿지 않는다 — 세 폭을 나란히 그려 콘텐츠 실폭이 얼마나
 * 남는지 눈으로 비교한다. 실제 픽셀로 그리지 않고 비율만 맞춘 정적
 * 도해다(라이브 리사이즈는 이 문서 페이지의 몫이 아니다).
 */
const BREAKPOINT_SCENARIOS = [
  { label: 'Mobile', sub: '<640px, LNB 숨김', frame: 'w-24', lnb: null, cols: 'grid-cols-1', tiles: 1 },
  { label: 'md', sub: '≥768px, LNB 224px', frame: 'w-40', lnb: 'w-8', cols: 'grid-cols-2', tiles: 2 },
  { label: 'lg', sub: '≥1024px, LNB 224px', frame: 'w-64', lnb: 'w-10', cols: 'grid-cols-6', tiles: 6 },
] as const

function BreakpointStrip() {
  return (
    <div className="flex flex-wrap items-end gap-6">
      {BREAKPOINT_SCENARIOS.map((s) => (
        <div key={s.label} className="flex flex-col gap-2">
          <div className={cn('bg-surface flex h-20 gap-1 rounded-md border p-1.5', s.frame)}>
            {s.lnb && <div className={cn('bg-foreground/80 shrink-0 rounded-sm', s.lnb)} aria-hidden />}
            <div className={cn('grid flex-1 content-start gap-1', s.cols)} aria-hidden>
              {Array.from({ length: s.tiles }, (_, i) => (
                <div key={i} className="bg-primary/50 h-3 rounded-sm" />
              ))}
            </div>
          </div>
          <div>
            <div className="text-body-3-semibold">{s.label}</div>
            <div className="text-muted-foreground text-caption-1-regular">{s.sub}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

export function LayoutPage() {
  return (
    <DocPage
      title="Layout"
      description="화면이 큰 틀에서 어떻게 나뉘는지, 반응형 기준점, 콘텐츠 폭, 반복되는 격자 패턴이에요."
    >
      <DocSection title="Overview">
        <p className="text-muted-foreground text-body-2-regular">
          반응형 기준점과 콘텐츠 폭은 지금 이 저장소가 실제로 쓰는 값을 있는 그대로 보여요.
          카드가 늘어서는 격자는 달라요. Container Grid System이라는 하나의 규칙이 있고, 이
          문서 사이트 자신과 설치형 <code className="text-body-3-regular font-mono">App Shell</code>을 쓰는 소비
          프로젝트 양쪽에 같은 이름으로 적용돼요.
        </p>
      </DocSection>

      <DocSection title="Breakpoints">
        <p className="text-muted-foreground text-body-2-regular">
          Tailwind v4 기본 다섯 단계를 그대로 써요. 이 저장소는 반응형 분기 대부분을{' '}
          <code className="text-body-3-regular font-mono">sm</code>과 <code className="text-body-3-regular font-mono">md</code>에서
          만들어요. 예를 들어 GNB의 데스크톱 메뉴와 모바일 메뉴 버튼, LNB 서랍의 2뎁스
          전환이 모두 <code className="text-body-3-regular font-mono">md</code> 기준이에요.{' '}
          <code className="text-body-3-regular font-mono">lg</code>는 드물게 쓰고,{' '}
          <code className="text-body-3-regular font-mono">xl</code>과 <code className="text-body-3-regular font-mono">2xl</code>은
          아직 쓰지 않아요.
        </p>
        <Card variant="surface" padding="none" className="gap-0 overflow-x-auto py-0">
          <table className="w-full text-left text-body-3-regular">
            <thead>
              <tr className="text-muted-foreground text-caption-1-regular">
                <th scope="col" className="px-3 py-2 text-caption-1-semibold">PREFIX</th>
                <th scope="col" className="px-3 py-2 text-caption-1-semibold">MIN-WIDTH</th>
              </tr>
            </thead>
            <tbody>
              {BREAKPOINTS.map((bp) => (
                <tr key={bp.prefix}>
                  <th scope="row" className="border-t px-3 py-3 text-body-3-semibold whitespace-nowrap">
                    <code className="text-body-3-regular font-mono">{bp.prefix}</code>
                  </th>
                  <td className="text-muted-foreground border-t px-3 py-3 whitespace-nowrap">{bp.minWidth}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </DocSection>

      <DocSection title="Content width">
        <p className="text-muted-foreground text-body-2-regular">
          페이지 콘텐츠 영역의 폭과 본문 줄 길이는 서로 다른 값을 써요. 화면 전체를 쓰는
          콘텐츠 영역은 <code className="text-body-3-regular font-mono">App Shell</code>의 header 배치가 본문 칸
          안에 세우는 페이지 줄이 정해요.
        </p>
        <Card variant="surface" className="gap-0 p-4">
          <code className="text-body-3-regular font-mono">
            {'<div className="mx-auto flex max-w-6xl gap-10">'}
          </code>
        </Card>
        <p className="text-muted-foreground text-body-2-regular">
          본문과 aside(목차) 두 칸을 합쳐 <code className="text-body-3-regular font-mono">max-w-6xl</code>(1152px)이에요.
          같은 자리에서 안쪽 여백도 화면 폭에 따라{' '}
          <code className="text-body-3-regular font-mono">px-5 py-8</code>에서 <code className="text-body-3-regular font-mono">sm:px-8 py-10</code>,{' '}
          <code className="text-body-3-regular font-mono">md:px-10 py-12</code> 순으로 늘어나요.
        </p>
        <p className="text-muted-foreground text-body-2-regular">
          반면 문단처럼 줄글을 읽는 자리는 화면 폭과 무관하게 줄 길이 자체가
          가독성을 정해요. 문서 본문은{' '}
          <code className="text-body-3-regular font-mono">max-w-2xl</code>(672px)로 고정해요. 화면이 넓다고
          한 줄이 한없이 길어지면 오히려 읽기 어려워져요.
        </p>
      </DocSection>

      <DocSection title="Container Grid System">
        <p className="text-muted-foreground text-body-2-regular">
          카드가 늘어서는 자리는 이 저장소 전체가 같은 규칙을 써요. 컨테이너 하나, 그리드
          행 하나, span recipe 여섯 개. <code className="text-body-3-regular font-mono">App Shell</code>(설치형{' '}
          <code className="text-body-3-regular font-mono">ui/app-shell.tsx</code>)을 쓰는 소비 프로젝트의 어드민
          화면뿐 아니라, 이 문서 사이트 자신(<code className="text-body-3-regular font-mono">DoDont</code>,{' '}
          <code className="text-body-3-regular font-mono">ExampleList</code>, <code className="text-body-3-regular font-mono">ComponentsIndex</code>{' '}
          등)도 같은 recipe로 지어요. 이 사이트의 틀도 <code className="text-body-3-regular font-mono">App Shell</code>의 header 배치라, 왼쪽
          메뉴가 md부터 콘텐츠 실폭을 줄이는 같은 구조이기 때문이에요. 다른 건 카드의 무게뿐이에요. 무거운 카드(차트, 표)는 recipe가 <code className="text-body-3-regular font-mono">lg</code>에서 트리거되고,
          가벼운 카드(숫자, 짧은 목록)는 <code className="text-body-3-regular font-mono">sm</code>에서 이미 트리거돼요.
        </p>

        <p className="text-muted-foreground text-body-2-semibold">페이지 컨테이너</p>
        <p className="text-muted-foreground text-body-2-regular">
          이 값은 <code className="text-body-3-regular font-mono">App Shell</code>을 쓰는 소비 프로젝트의 대시보드 페이지
          몫이에요. 이 문서 사이트 자신은 <code className="text-body-3-regular font-mono">DocPage</code>가 이미 정한 읽기용
          리듬(절 사이 <code className="text-body-3-regular font-mono">gap-16</code>/<code className="text-body-3-regular font-mono">md:gap-20</code>)을
          그대로 써요. 서로 다른 콘텐츠(줄글 문서 vs 데이터 대시보드)라 의도적으로 달라요.
        </p>
        <Card variant="surface" className="gap-0 p-4">
          <code className="text-body-3-regular font-mono">{'<div className="flex flex-col gap-10 px-6 py-8">'}</code>
        </Card>
        <p className="text-muted-foreground text-body-2-regular">
          <code className="text-body-3-regular font-mono">px-6</code>(24px)은 <code className="text-body-3-regular font-mono">PageHeader</code>가
          이미 쓰는 값이고, <code className="text-body-3-regular font-mono">gap-10</code>(40px)은 섹션(카드 묶음) 사이 세로
          간격이에요. 최대폭은 두지 않아요. 표, 차트가 중심인 화면은 넓게 쓸수록 유리해요.
        </p>

        <p className="text-muted-foreground mt-4 text-body-2-semibold">그리드 행</p>
        <Card variant="surface" className="gap-0 p-4">
          <code className="text-body-3-regular font-mono">
            {'<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">'}
          </code>
        </Card>
        <p className="text-muted-foreground text-body-2-regular">
          모바일은 1칸, <code className="text-body-3-regular font-mono">sm</code>(640px)은 2칸, <code className="text-body-3-regular font-mono">lg</code>
          (1024px)은 진짜 12칸이에요. <code className="text-body-3-regular font-mono">md</code>(768px)에 별도 단계를 두지
          않는 이유는 <code className="text-body-3-regular font-mono">App Shell</code>의 왼쪽 메뉴가 sidebar 배치든 header 배치든 md부터
          폭을 항상 고정(224px)으로 가져가기 때문이에요. 뷰포트가 넓어져도 콘텐츠 실폭은 그만큼 못 늘어나요:
        </p>
        <BreakpointStrip />

        <p className="text-muted-foreground mt-4 text-body-2-regular">
          카드마다 아래 여섯 recipe 중 하나를 이름으로 골라요. 전부 모바일, sm, lg 세 단계를
          이미 포함한 완성형 클래스이고, 간격은 여섯 개 모두 <code className="text-body-3-regular font-mono">gap-4</code>
          (16px) 하나로 고정이에요. recipe는 폭(span)만 정해요.
        </p>
        <Card variant="surface" className="gap-0 divide-y overflow-hidden py-0">
          {GRID_RECIPES.map((recipe) => (
            <div key={recipe.name} className="flex flex-col gap-2 p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <span className="text-body-2-semibold">{recipe.name}</span>
                <span className="text-muted-foreground text-caption-1-regular">lg {recipe.spans.join('+')}/12</span>
              </div>
              <RecipeBar spans={recipe.spans} />
              <code className="text-body-3-regular font-mono">{recipe.classes}</code>
              <span className="text-muted-foreground text-body-3-regular">{recipe.usage}</span>
            </div>
          ))}
        </Card>
        <p className="text-muted-foreground text-body-2-regular">
          이 규칙에 안 맞는 특이 케이스(라벨+값처럼 폭이 고정된 두 칸, <code className="text-body-3-regular font-mono">Steps</code>,{' '}
          <code className="text-body-3-regular font-mono">Field</code>가 쓰는 <code className="text-body-3-regular font-mono">grid-cols-[auto_1fr]</code>)는
          recipe의 대상이 아니에요. 카드 나열이 아닌 다른 문제예요. 한 줄짜리 배치도 grid 대신
          flex로 충분해요.
        </p>
      </DocSection>

      <DocSection title="Background layers">
        <p className="text-muted-foreground text-body-2-regular">
          <code className="text-body-3-regular font-mono">App Shell</code> 화면은 바탕 위에 구획을 얹는 구조예요. 본문
          뒤는 <code className="text-body-3-regular font-mono">canvas</code> 바탕이고, Page Header와 탭 줄은 그 바탕 위에
          그대로 놓여요. 사이드바와 본문의 구획(조회 패널, 처리 띠, Metric Card, 표 묶음)은{' '}
          <code className="text-body-3-regular font-mono">card</code> 면으로 떠서 선 없이 갈려요. 본문의 구획은 Card를
          variant <code className="text-body-3-regular font-mono">surface</code>로 두고, 표는 페이지 줄과 함께 Card
          surface 하나로 감싸요.
        </p>
        <p className="text-muted-foreground text-body-2-regular">
          층과 토큰, 테두리가 남는 곳과 없어지는 곳은{' '}
          <Link to="/foundations/color-role" className="underline underline-offset-2">
            Color Role
          </Link>
          의 Hierarchy에 있어요.
        </p>
      </DocSection>

      <DocSection title="Guidelines">
        <DoDont
          do={[
            '반응형은 sm과 md 위주로 설계해요',
            '페이지 콘텐츠 폭은 max-w-6xl을 벗어나지 않아요',
            '카드가 늘어서는 자리는 그리드 행 + 여섯 recipe 중 하나로 지어요. 이 사이트 자신도 예외가 아니에요',
            '가벼운 카드(숫자, 짧은 목록)는 recipe를 sm부터, 무거운 카드(차트, 표)는 lg부터 트리거해요',
          ]}
          dont={[
            '임의로 새 breakpoint 값을 만들어요',
            '임의 값 대괄호 표기([3px], [#abc])를 써요',
            '근거 없이 lg, xl 단계에 새 레이아웃을 얹어요',
            '카드 폭을 계산해서 col-span 숫자를 직접 골라요. 여섯 recipe 중 하나를 그대로 써요',
          ]}
        />
      </DocSection>
    </DocPage>
  )
}
