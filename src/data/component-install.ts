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
