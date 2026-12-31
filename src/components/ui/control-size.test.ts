import { describe, expect, it } from 'vitest'
import { buttonVariants } from '@/components/ui/button'
import { controlShellVariants, inputVariants } from '@/components/ui/input'
import { components } from '@/data/registry'
import { cn } from '@/lib/utils'

/**
 * 컨트롤의 글자는 size를 따른다. sm(높이 32px)은 14px, default와 lg는 16px이다.
 * Button은 Label, 입력칸 껍데기는 Body 계열 Text Style을 쓴다. 컴포넌트는 cn()으로
 * 기본 글자와 size 글자를 합치므로, 합친 뒤에 한 Text Style만 남는지 본다.
 */
const TEXT_STYLE = /(?<![\w-])text-(?:label|body)-\d-(?:regular|medium|semibold)(?![\w-])/g

function textStyles(className: string): string[] {
  return className.match(TEXT_STYLE) ?? []
}

describe('Button 글자는 size를 따른다', () => {
  it('sm은 text-label-2-medium 하나만 남는다', () => {
    expect(textStyles(cn(buttonVariants({ size: 'sm' })))).toEqual(['text-label-2-medium'])
  })

  it('default, lg, icon은 지금처럼 text-label-1-medium이다', () => {
    for (const size of ['default', 'lg', 'icon'] as const) {
      expect(textStyles(cn(buttonVariants({ size })))).toEqual(['text-label-1-medium'])
    }
  })
})

describe('입력칸 껍데기 글자는 size를 따른다', () => {
  it('sm은 text-body-3-regular 하나만 남는다', () => {
    expect(textStyles(cn(controlShellVariants({ size: 'sm' })))).toEqual(['text-body-3-regular'])
    expect(textStyles(inputVariants({ size: 'sm' }))).toEqual(['text-body-3-regular'])
  })

  it('default와 lg는 지금처럼 text-body-2-regular이다', () => {
    for (const size of ['default', 'lg'] as const) {
      expect(textStyles(inputVariants({ size }))).toEqual(['text-body-2-regular'])
    }
  })

  it('size를 넘기지 않는 Textarea는 text-body-2-regular이다', () => {
    expect(textStyles(inputVariants({}))).toEqual(['text-body-2-regular'])
  })
})

describe('문서의 글자 설명이 실제 글자와 맞는다', () => {
  function meta(componentId: string) {
    return components.find((component) => component.id === componentId)
  }
  function anatomyNotes(componentId: string): string {
    return (meta(componentId)?.anatomy ?? []).map((part) => part.note ?? '').join(' ')
  }
  function sizeNote(componentId: string, value: string): string {
    const size = meta(componentId)?.properties?.find((property) => property.name === 'size')
    return size?.options.find((option) => option.value === value)?.note ?? ''
  }

  it('Button의 Label 부위에 sm의 text-label-2-medium이 적혀 있고 Size는 14px, 16px로 적혀 있다', () => {
    expect(anatomyNotes('button')).toContain('sm은 text-label-2-medium')
    expect(sizeNote('button', 'sm')).toContain('14px')
    expect(sizeNote('button', 'default')).toContain('16px')
  })

  it('입력칸을 쓰는 컴포넌트는 부위 설명에 sm의 text-body-3-regular가, Size에 14px가 적혀 있다', () => {
    for (const id of ['input', 'password-input', 'select', 'date-picker', 'combobox', 'input-group']) {
      expect(anatomyNotes(id), id).toContain('text-body-3-regular')
      expect(sizeNote(id, 'sm'), id).toContain('14px')
    }
  })
})
