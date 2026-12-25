import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { Bounds } from '@/components/docs/Bounds'
import { ComponentPage } from '@/components/docs/ComponentPage'
import type { RenderOptions } from '@/components/docs/PropertyBlock'
import { CodeBlock } from '@/components/ui/code-block'
import { componentInstallCommand } from '@/data/component-install'
import { getComponent } from '@/data/registry'
import { Placeholder } from '@/routes/Placeholder'

/* 레지스트리 항목 이름에서 만든 이 컴포넌트의 실제 설치 명령. 예시도 지어낸 명령 대신 이것을 쓴다 */
const INSTALL = componentInstallCommand('code-block') ?? ''

const WEBHOOK_URL =
  'https://hooks.example.com/services/T0A1B2C3D/B4E5F6G7H/settlement-daily-report?token=8f3c2a91d7e64b0c'

const CONFIG = [
  "import { defineConfig } from 'vite'",
  "import tailwindcss from '@tailwindcss/vite'",
  '',
  'export default defineConfig({',
  '  plugins: [tailwindcss()],',
  '})',
].join('\n')

const LONG_COMMAND =
  'curl -X POST https://api.example.com/v1/orders/export -H "Authorization: Bearer $TOKEN" -d \'{"from":"2026-12-01","to":"2026-12-22"}\''

function renderCodeBlock(options: RenderOptions) {
  const hasTitle = options.header === 'title'
  const wrap = options.wrap === 'wrap'
  /*
   * wrap은 상자보다 긴 줄이 있어야 차이가 보인다. 무대 폭을 고정해 한 줄
   * 명령도 상자를 넘게 하고, 머리 줄이 있으면 파일 이름이 붙는 설정 예시를 쓴다.
   * Code Block은 놓인 자리를 채우므로(w-full) 폭은 여기서 정한다. 축 무대의
   * 칸은 내용 폭을 따르므로 고정 폭이 없으면 칸이 복사 버튼만큼으로 줄어든다.
   */
  return (
    <div className="w-80 max-w-full">
      {hasTitle ? (
        <CodeBlock code={CONFIG} title="vite.config.ts" wrap={wrap} />
      ) : (
        <CodeBlock code={INSTALL} wrap={wrap} />
      )}
    </div>
  )
}

/*
 * 부위는 CodeBlock 안에서 그려지므로 data-anatomy를 바깥에서 달 수 없다.
 * 컴포넌트가 이미 부위마다 data-slot을 달고 있어 그 이름을 data-anatomy로
 * 옮겨 적는다. 자식의 레이아웃 효과는 부모(Anatomy)의 효과보다 먼저 돌므로
 * Anatomy가 지시선을 재기 전에 이름이 붙어 있다.
 */
const SLOT_TO_PART: [slot: string, part: string][] = [
  ['code-block', 'container'],
  ['code-block-title', 'title'],
  ['code-block-code', 'code'],
  ['code-block-copy', 'copy'],
]

function AnatomyPreview() {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    for (const [slot, part] of SLOT_TO_PART) {
      root.querySelector(`[data-slot="${slot}"]`)?.setAttribute('data-anatomy', part)
    }
  }, [])

  return (
    <div ref={ref} className="w-80">
      <CodeBlock code="npm run dev" title="터미널" />
    </div>
  )
}

function renderExample(exampleId: string): ReactNode {
  switch (exampleId) {
    case 'install-command':
      return (
        <div className="flex flex-col gap-3">
          <p className="text-body-2-regular">Code Block을 프로젝트에 받아요.</p>
          <CodeBlock code={INSTALL} copyLabel="설치 명령 복사" />
        </div>
      )

    case 'webhook-url':
      return (
        <div className="flex flex-col gap-3">
          <p className="text-body-2-regular">메신저의 수신 웹훅 설정에 아래 주소를 붙여 넣어요.</p>
          <CodeBlock code={WEBHOOK_URL} title="수신 웹훅 주소" wrap />
        </div>
      )

    case 'config-snippet':
      return <CodeBlock code={CONFIG} title="vite.config.ts" />

    case 'long-line':
      return <CodeBlock code={LONG_COMMAND} copyLabel="내보내기 요청 복사" />

    case 'narrow-screen':
      return (
        <Bounds className="w-60">
          <CodeBlock code={INSTALL} copyLabel="설치 명령 복사" />
        </Bounds>
      )

    default:
      return null
  }
}

export function CodeBlockPage() {
  const meta = getComponent('code-block')
  if (!meta) return <Placeholder title="Code Block 메타를 찾을 수 없습니다" />

  return (
    <ComponentPage
      meta={meta}
      render={renderCodeBlock}
      preview={<AnatomyPreview />}
      renderExample={renderExample}
    />
  )
}
