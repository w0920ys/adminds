import registryJson from '../../registry.json'

/*
 * 컴포넌트 하나를 받는 설치 명령. 문서에 문자열로 적지 않고 registry.json의
 * homepage와 항목 이름에서 만든다 — 항목 이름이 바뀌거나 빠지면 문서가 없는
 * 주소를 시키는 대신 명령 자체가 사라지고, 테스트가 그것을 잡는다.
 */
const items = registryJson.items as { name: string; type: string }[]

export function componentInstallCommand(id: string): string | undefined {
  const item = items.find((entry) => entry.name === id && entry.type === 'registry:ui')
  if (!item) return undefined
  return `npx shadcn@latest add ${registryJson.homepage}/r/${item.name}.json`
}

/*
 * 묶음 항목(registry:item)을 받는 설치 명령. tokens는 토큰만, adminds는 토큰과
 * 컴포넌트 전부다. 첫 화면과 Install 문서가 같은 명령을 쓴다.
 */
export function bundleInstallCommand(name: 'tokens' | 'adminds'): string {
  const item = items.find((entry) => entry.name === name && entry.type === 'registry:item')
  if (!item) throw new Error(`registry.json에 ${name} 항목이 없다`)
  return `npx shadcn@latest add ${registryJson.homepage}/r/${item.name}.json`
}

/** llms.txt 주소. 사이트 주소(homepage)에서 만든다 */
export const LLMS_TXT_URL = `${registryJson.homepage}/llms.txt`
