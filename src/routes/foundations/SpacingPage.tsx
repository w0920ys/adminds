import { useEffect, useState } from 'react'
import tokensCss from '@/styles/tokens.css?raw'
import { DocPage, DocSection } from '@/components/docs/DocPage'
import { DoDont } from '@/components/docs/DoDont'
import { TokenTable } from '@/components/docs/TokenTable'
import { parseTokenNames, readTokens, type TokenRow } from '@/lib/tokens'
import { Card } from '@/components/ui/card'

const SPACING_NAMES = parseTokenNames(tokensCss, '--spacing-')
const RADIUS_NAMES = parseTokenNames(tokensCss, '--radius-')

const STEPS = [1, 2, 3, 4, 6, 8, 10, 12, 16]

export function SpacingPage() {
  const [density, setDensity] = useState<TokenRow[]>([])
  const [radius, setRadius] = useState<TokenRow[]>([])

  useEffect(() => {
    setDensity(readTokens(SPACING_NAMES, '--spacing-'))
    setRadius(readTokens(RADIUS_NAMES, '--radius-'))
  }, [])

  return (
    <DocPage
      title="Spacing"
      description="간격은 4px 배수로만 써요. 어드민은 정보 밀도가 높아 임의 값이 하나 섞이면 정렬이 눈에 띄게 어긋나요."
    >
      <DocSection title="Overview">
        <p className="text-muted-foreground text-body-2-regular">
          요소 사이 간격을 4px 배수 스케일로 정하고, 밀도에 따라 그 스케일을 어떻게 조절하는지
          정해요. 간격이 아닌 값, 색이나 글자 크기, 은 Color와 Typography에서 다뤄요.
          컴포넌트나 레이아웃에 여백을 넣을 때 이 문서에서 값을 골라요.
        </p>
      </DocSection>

      <DocSection title="Scale">
        <Card variant="surface" className="gap-2 p-4">
          {STEPS.map((step) => (
            <div key={step} className="flex items-center gap-3">
              <code className="text-muted-foreground w-12 shrink-0 text-body-3-regular font-mono">{step}</code>
              <div className="bg-primary h-3 rounded-sm" style={{ width: `calc(var(--spacing) * ${step})` }} />
              <span className="text-muted-foreground text-caption-1-regular">{step * 4}px</span>
            </div>
          ))}
        </Card>
      </DocSection>

      <DocSection title="Density">
        <p className="text-muted-foreground text-body-2-regular">
          컨트롤과 테이블 행의 높이를 토큰으로 묶어 화면마다 흔들리지 않게 해요.
        </p>
        <TokenTable rows={density} label="밀도 토큰" />
      </DocSection>

      <DocSection title="Radius">
        <TokenTable rows={radius} label="radius 토큰" />
      </DocSection>

      <DocSection title="Guidelines">
        <DoDont
          do={[
            '간격은 4px 배수로만 써요',
            '컨트롤 높이는 density 토큰을 써요',
            '관련된 요소는 가깝게, 다른 그룹은 멀게 배치해요',
          ]}
          dont={[
            '스케일에 없는 임의 px 값을 쓰지 않아요',
            '여백으로 위계를 만들 수 있는 곳에 구분선을 넣지 않아요',
            '같은 층위의 카드에 서로 다른 안쪽 여백을 쓰지 않아요',
          ]}
        />
      </DocSection>
    </DocPage>
  )
}
