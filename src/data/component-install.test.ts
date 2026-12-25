import { describe, expect, it } from 'vitest'
import { bundleInstallCommand, componentInstallCommand, LLMS_TXT_URL } from '@/data/component-install'
import { components } from '@/data/registry'

describe('componentInstallCommand', () => {
  it('registry.json의 항목 이름으로 명령을 만든다', () => {
    expect(componentInstallCommand('button')).toBe(
      'npx shadcn@latest add https://adminds.vercel.app/r/button.json',
    )
  })

  it('registry:ui가 아닌 이름이나 없는 이름은 명령을 만들지 않는다', () => {
    expect(componentInstallCommand('tokens')).toBeUndefined()
    expect(componentInstallCommand('nope')).toBeUndefined()
  })

  it('Code 절이 있는 컴포넌트는 모두 설치 명령을 갖는다', () => {
    const missing = components.filter((c) => c.code && !componentInstallCommand(c.id)).map((c) => c.id)
    expect(missing).toEqual([])
  })
})

describe('bundleInstallCommand', () => {
  it('토큰 묶음과 전체 묶음의 명령을 registry.json에서 만든다', () => {
    expect(bundleInstallCommand('tokens')).toBe('npx shadcn@latest add https://adminds.vercel.app/r/tokens.json')
    expect(bundleInstallCommand('adminds')).toBe('npx shadcn@latest add https://adminds.vercel.app/r/adminds.json')
  })

  it('llms.txt 주소는 사이트 주소 아래에 있다', () => {
    expect(LLMS_TXT_URL).toBe('https://adminds.vercel.app/llms.txt')
  })
})
