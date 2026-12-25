import * as fs from 'node:fs'
import { describe, expect, it } from 'vitest'
import { buildComponentApi, COMPONENT_API_PATH } from './component-api.ts'

/*
 * src/data/component-api.ts는 컴포넌트 소스의 타입에서 만든 생성 파일이다. 컴포넌트에
 * prop을 더하고 다시 굽지 않으면 Web 탭의 props 표가 조용히 낡는다. 실제로 App Shell에
 * 속성 넷을 더했을 때 설명이 빠져 생성이 멈췄고, 표는 한 차례 내내 옛 상태였다.
 * 지금 소스로 다시 만들어 파일과 글자까지 같은지 본다. 설명이 빠진 prop이 있으면
 * buildComponentApi가 예외를 던져 이 테스트도 그 이유를 보이며 실패한다.
 *
 * 이 테스트는 scripts 아래에 둔다. TypeScript 컴파일러와 node:fs를 쓰므로 node 타입이
 * 있는 tsconfig.node.json 쪽에서 검사받아야 한다. src 아래 두면 앱 전체 타입이 흔들린다.
 */
describe('src/data/component-api.ts', () => {
  it('지금 소스에서 만든 내용과 바이트까지 같다', () => {
    expect(fs.readFileSync(COMPONENT_API_PATH, 'utf8')).toBe(buildComponentApi())
  }, 120_000)
})
