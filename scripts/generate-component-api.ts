import * as fs from 'node:fs'
import { buildComponentApi, COMPONENT_API_PATH } from './component-api.ts'

// CLI 전용. 만드는 일은 component-api.ts가 하고, 이 파일은 결과를 쓰는 일만 한다.
// 만들다 멈추면(설명이 없는 prop 등) 예외로 끝나 npm run registry도 그 자리에서 멈춘다.
const source = buildComponentApi()
fs.writeFileSync(COMPONENT_API_PATH, source)
console.log(`wrote src/data/component-api.ts (${(source.match(/"importLine"/g) ?? []).length} components)`)
