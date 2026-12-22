import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { docProse } from '@/components/docs/DocPage'
import { HeadingAnchor } from '@/components/docs/HeadingAnchor'
import { CodeBlock } from '@/components/ui/code-block'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { componentInstallCommand } from '@/data/component-install'
import type { ComponentCode, ComponentMeta } from '@/data/registry'
import { cn } from '@/lib/utils'

/** Code 절 안의 작은 절 하나. PropertyBlock의 머리와 같은 모양이라 목차에 h3로 함께 선다 */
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
    <section className="flex flex-col gap-4">
      <div>
        <div className="group flex items-center">
          <h3 className="text-18 font-semibold">{title}</h3>
          <HeadingAnchor />
        </div>
        <p className={cn('text-muted-foreground mt-2 text-16', docProse)}>{description}</p>
      </div>
      {children}
    </section>
  )
}

/*
 * 표 칸은 기본이 whitespace-nowrap이다. 이름과 기본값은 짧아 한 줄로 두고,
 * 타입과 설명만 줄을 바꾸게 풀어 준다 — 타입이 문자열 여섯 개의 합집합처럼
 * 길어도 표가 화면 밖으로 밀려나지 않고, 좁은 화면에서는 표가 스스로 가진
 * 가로 스크롤 안에서 굴러간다. 설명 칸의 min-w-64는 설명이 한두 글자씩
 * 세로로 쌓이지 않게 하는 바닥이다.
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
            <TableCell className="py-3 align-top font-mono font-medium">{prop.name}</TableCell>
            <TableCell className="min-w-48 py-3 align-top font-mono whitespace-normal">{prop.type}</TableCell>
            <TableCell className="text-muted-foreground py-3 align-top font-mono">{prop.default ?? '없음'}</TableCell>
            <TableCell className="min-w-64 py-3 align-top whitespace-normal">{prop.description}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

/**
 * 컴포넌트를 코드로 가져다 쓰는 데 필요한 네 가지 — 설치, import, 가장 짧은
 * 사용 예, props. meta.code가 있는 문서에만 선다.
 */
export function CodeSection({ meta }: { meta: ComponentMeta }) {
  if (!meta.code) return null
  const install = componentInstallCommand(meta.id)

  return (
    <div className="flex flex-col gap-10 md:gap-12">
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
        <CodeBlock code={meta.code.import} copyLabel="import 줄 복사" />
      </CodeSubsection>

      <CodeSubsection
        title="Basic usage"
        description="가장 짧은 사용 예예요. 다른 조합은 위 Playground에서 옵션을 고르면 그 코드가 보여요."
      >
        <CodeBlock code={meta.code.usage} copyLabel="사용 예 복사" />
      </CodeSubsection>

      <CodeSubsection
        title="Props"
        description="코드에서 넘기는 값이에요. 아래 Properties는 화면에서 보이는 축과 값을 고르는 기준을 다뤄요."
      >
        <PropsTable name={meta.name} code={meta.code} />
      </CodeSubsection>
    </div>
  )
}
