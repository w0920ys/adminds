import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import type { ComponentMeta } from '@/data/registry'
import type { PropertyRender, RenderOptions } from '@/components/docs/PropertyBlock'
import { useDocTextStyles } from '@/components/docs/doc-text'
import { forcedStateClass } from '@/components/docs/state-preview'
import { CodeBlock } from '@/components/ui/code-block'
import { cn } from '@/lib/utils'

function initialOptions(meta: ComponentMeta): RenderOptions {
  return Object.fromEntries(meta.properties.map((p) => [p.name, p.options[0].value]))
}

export function Playground({
  meta,
  render,
  renderCode,
  options: controlledOptions,
  onOptionsChange,
}: {
  meta: ComponentMeta
  render: PropertyRender
  /** 고른 옵션의 JSX. 주면 무대와 옵션 아래에 코드가 보인다 */
  renderCode?: (options: RenderOptions) => string
  /**
   * 고른 옵션을 바깥에서 쥘 때 준다. 문서가 탭으로 나뉘면 Design 탭과 Web 탭의
   * 놀이터가 같은 조합을 보여야 해서, 탭을 오가도 고른 값이 남도록 쓴다.
   */
  options?: RenderOptions
  onOptionsChange?: (next: RenderOptions) => void
}) {
  /*
   * Text Style을 켠 문서에서는 옵션 묶음 이름을 메뉴 묶음 이름과 같은 Caption 1
   * Regular로 두고 대문자로 바꾸지 않는다. 옵션 이름도 한 줄 라벨이라 Caption 1
   * Regular이고, 고른 옵션은 굵기가 아니라 면으로 가른다.
   */
  const textStyles = useDocTextStyles()
  const groupLabelClass = textStyles
    ? 'text-muted-foreground text-caption-1-regular'
    : 'text-muted-foreground text-12 font-bold tracking-widest'
  const [ownOptions, setOwnOptions] = useState<RenderOptions>(() => initialOptions(meta))
  const options = controlledOptions ?? ownOptions
  const setOptions = (update: RenderOptions | ((prev: RenderOptions) => RenderOptions)) => {
    const next = typeof update === 'function' ? update(options) : update
    if (controlledOptions === undefined) setOwnOptions(next)
    onOptionsChange?.(next)
  }
  const base = initialOptions(meta)
  const isInitial = meta.properties.every((p) => options[p.name] === base[p.name])

  /*
   * 좁은 화면의 한 칸 격자도 minmax(0,1fr)로 묶는다. 기본 열(auto)은 칸 안
   * 내용의 최소 폭을 따라가서, 무대에 고정 폭 예시가 놓이면 390 폭에서 격자가
   * 화면 밖으로 밀려났다. 무대 자신의 격자(grid-cols-1)도 같은 이유로 묶어,
   * 예시의 max-w-full이 무대 안쪽 폭에 걸리게 한다.
   */
  const stage = (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:gap-5 lg:grid-cols-[minmax(0,1fr)_16rem]">
      <div
        className={cn(
          'bg-surface-raised grid min-h-44 grid-cols-1 place-items-center rounded-lg border p-6 md:p-8',
          forcedStateClass(options.state),
        )}
      >
        {render(options)}
      </div>

      <div className="flex flex-col gap-5 rounded-lg border p-4 md:p-5">
        <div className="flex items-center justify-between">
          <p className={groupLabelClass}>Options</p>
          <button
            type="button"
            onClick={() => setOptions(initialOptions(meta))}
            disabled={isInitial}
            className={cn(
              'text-muted-foreground hover:bg-accent flex items-center gap-1 rounded-md px-2 py-1 disabled:pointer-events-none disabled:opacity-50',
              textStyles ? 'text-caption-1-regular' : 'text-12',
            )}
          >
            <RotateCcw size={12} aria-hidden /> Reset
          </button>
        </div>
        {meta.properties.map((property) => (
          <fieldset key={property.name} className="flex flex-col gap-2">
            <legend className={groupLabelClass}>
              {textStyles ? property.title : property.title.toUpperCase()}
            </legend>
            <div className="flex flex-wrap gap-1.5">
              {property.options.map((option) => {
                const selected = options[property.name] === option.value
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() =>
                      setOptions((prev) => ({ ...prev, [property.name]: option.value }))
                    }
                    className={cn(
                      'rounded-md border px-2 py-1',
                      textStyles ? 'text-caption-1-regular' : 'text-12',
                      selected
                        ? cn('bg-primary text-primary-foreground border-transparent', !textStyles && 'font-medium')
                        : 'hover:bg-accent/60',
                    )}
                  >
                    {option.value}
                  </button>
                )
              })}
            </div>
          </fieldset>
        ))}
      </div>
    </div>
  )

  if (!renderCode) return stage

  return (
    <div className="flex flex-col gap-4 md:gap-5">
      {stage}
      <CodeBlock code={renderCode(options)} title="고른 옵션의 코드" copyLabel="고른 옵션의 코드 복사" />
    </div>
  )
}
