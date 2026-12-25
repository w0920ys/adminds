import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { DocSection } from '@/components/docs/DocPage'
import { CodeBlock } from '@/components/ui/code-block'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { getComponentCode } from '@/data/component-code'
import { componentInstallCommand } from '@/data/component-install'
import type { ComponentCode, ComponentMeta } from '@/data/registry'

/** Web 탭의 절 하나. 절 제목 아래 한 문장 설명을 두고 내용을 놓는다 */
function CodeSubsection({
  title,
  description,
  children,
}: {
  title: string
  description: ReactNode
  children: ReactNode
}) {
  return (
    <DocSection title={title}>
      <p className="text-muted-foreground text-body-2-regular">{description}</p>
      {children}
    </DocSection>
  )
}

/*
 * 표 칸은 기본이 whitespace-nowrap이다. 이름과 기본값은 짧아 한 줄로 두고,
 * 타입과 설명만 줄을 바꾸게 풀어 준다 — 타입이 문자열 여섯 개의 합집합처럼
 * 길어도 표가 화면 밖으로 밀려나지 않고, 좁은 화면에서는 표가 스스로 가진
 * 가로 스크롤 안에서 굴러간다. 설명 칸의 min-w-64는 설명이 한두 글자씩
 * 세로로 쌓이지 않게 하는 바닥이다.
 *
 * 칸은 모두 Body 3 Regular다. prop 이름, 타입, 기본값은 코드라 같은 크기에
 * --font-mono만 더한다.
 */
function PropsTable({ name, code }: { name: string; code: ComponentCode }) {
  return (
    <Table label={`${name} props`}>
      <TableHeader>
        <TableRow>
          <TableHead>이름</TableHead>
          <TableHead>타입</TableHead>
          <TableHead>기본값</TableHead>
          <TableHead>설명</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {code.props.map((prop) => (
          <TableRow key={prop.name}>
            <TableCell className="text-body-3-regular py-3 align-top font-mono">{prop.name}</TableCell>
            <TableCell className="text-body-3-regular min-w-48 py-3 align-top font-mono whitespace-normal">
              {prop.type}
            </TableCell>
            <TableCell className="text-muted-foreground text-body-3-regular py-3 align-top font-mono">
              {prop.default ?? '없음'}
            </TableCell>
            <TableCell className="text-body-3-regular min-w-64 py-3 align-top whitespace-normal">
              {prop.description}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

/**
 * 컴포넌트 문서 Web 탭. 컴포넌트를 코드로 가져다 쓰는 데 필요한 것 — 설치, import,
 * 가장 짧은 사용 예, 고른 옵션의 코드를 보는 놀이터(playground), props.
 */
export function CodeSection({ meta, playground }: { meta: ComponentMeta; playground?: ReactNode }) {
  const code = getComponentCode(meta)
  if (!code) return null
  const install = componentInstallCommand(meta.id)

  return (
    <>
      {install && (
        <CodeSubsection
          title="Install"
          description={
            <>
              이 컴포넌트와 함께 토큰, 그리고 이 컴포넌트가 쓰는 다른 컴포넌트까지 받아요. 받는
              쪽 프로젝트의 요건은{' '}
              <Link to="/get-started/install" className="underline underline-offset-2">
                Install
              </Link>{' '}
              문서에 있어요.
            </>
          }
        >
          <CodeBlock code={install} copyLabel="설치 명령 복사" />
        </CodeSubsection>
      )}

      <CodeSubsection title="Import" description="받은 파일은 components/ui 아래에 놓여요.">
        <CodeBlock code={code.import} copyLabel="import 줄 복사" />
      </CodeSubsection>

      <CodeSubsection
        title="Basic usage"
        description="가장 짧은 사용 예예요. 다른 조합의 코드는 아래 Playground에서 옵션을 고르면 보여요."
      >
        <CodeBlock code={code.usage} copyLabel="사용 예 복사" />
      </CodeSubsection>

      {playground && (
        <CodeSubsection
          title="Playground"
          description="옵션을 고르면 그 조합의 코드가 아래에 보여요. Design 탭의 Playground와 같은 조합을 보여요."
        >
          {playground}
        </CodeSubsection>
      )}

      <CodeSubsection
        title="Props"
        description="코드에서 넘기는 값이에요. 화면에서 보이는 축과 값을 고르는 기준은 Design 탭의 Properties에 있어요."
      >
        <PropsTable name={meta.name} code={code} />
      </CodeSubsection>
    </>
  )
}
