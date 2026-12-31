import { components } from '@/data/registry'

/*
 * 문서 글 안의 컴포넌트 이름(LNB 이름)을 찾아 그 문서로 이을 자리를 돌려준다.
 * 같은 글(한 문단) 안에서는 이름마다 처음 나온 자리 하나만 잇고, 되풀이는 잇지 않는다.
 * 지금 문서의 컴포넌트는 잇지 않는다. 자기 문서로 가는 링크는 갈 곳이 없다.
 *
 * Item은 잇지 않는다. 'Dropdown Menu와 같은 Item 규칙'처럼 메뉴 항목이라는 보통 낱말로
 * 더 자주 쓰여, 이으면 Item 컴포넌트 문서로 잘못 보낸다.
 */
const SKIP = new Set(['item'])

/* 긴 이름부터 맞춘다. 'Alert Dialog'가 'Dialog'보다, 'Toggle Group'이 'Toggle'보다 먼저다 */
const NAMED = components
  .filter((meta) => !SKIP.has(meta.id))
  .map((meta) => ({ id: meta.id, name: meta.name }))
  .sort((a, b) => b.name.length - a.name.length)

const PATTERN = new RegExp(
  `(?<![A-Za-z])(${NAMED.map((item) => item.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?![A-Za-z])`,
  'g',
)

export type TextPart = { text: string; id?: string }

/** 글을 잇지 않는 조각과 잇는 조각(id가 있는 것)으로 나눈다 */
export function linkComponentNames(text: string, selfId?: string): TextPart[] {
  const parts: TextPart[] = []
  const seen = new Set<string>()
  let last = 0
  for (const match of text.matchAll(PATTERN)) {
    const item = NAMED.find((entry) => entry.name === match[1])
    const at = match.index ?? 0
    if (!item || item.id === selfId || seen.has(item.id)) continue
    seen.add(item.id)
    if (at > last) parts.push({ text: text.slice(last, at) })
    parts.push({ text: match[1], id: item.id })
    last = at + match[1].length
  }
  if (last < text.length) parts.push({ text: text.slice(last) })
  return parts
}
