import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { DocSection, docProse } from '@/components/docs/DocPage'
import { HeadingAnchor } from '@/components/docs/HeadingAnchor'
import { CodeBlock } from '@/components/ui/code-block'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { componentInstallCommand } from '@/data/component-install'
import type { ComponentCode, ComponentMeta } from '@/data/registry'
import { cn } from '@/lib/utils'

/**
 * Code 절 안의 작은 절 하나. PropertyBlock의 머리와 같은 모양이라 목차에 h3로 함께 선다.
 * 문서가 탭으로 나뉘어 Web 탭에 홀로 놓일 때는 감쌀 Code 절이 없으므로 h2 절(DocSection)로 선다.
 */
function CodeSubsection({
  title,
  description,
  level,
  children,
}: {
  title: string
  description: ReactNode
  level: 2 | 3
  children: ReactNode
}) {
  if (level === 2) {
    return (
      <DocSection title={title}>
        <p className="text-muted-foreground text-16">{description}</p>
        {children}
      </DocSection>
    )
  }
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
 *
 * placement가 'section'이면 Design 내용과 한 장에 섞인 Code 절 안에 h3로 서고,
 * 'tab'이면 Web 탭에 홀로 놓여 h2로 선다. 탭에서는 고른 옵션의 코드를 보는
 * 놀이터(playground)를 사용 예와 props 사이에 끼운다.
 */
export function CodeSection({
  meta,
  placement = 'section',
  playground,
}: {
  meta: ComponentMeta
  placement?: 'section' | 'tab'
  playground?: ReactNode
}) {
  if (!meta.code) return null
  const install = componentInstallCommand(meta.id)
  const level = placement === 'tab' ? 2 : 3

  const sections = (
    <>
      {install && (
        <CodeSubsection
          level={level}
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

      <CodeSubsection level={level} title="Import" description="받은 파일은 components/ui 아래에 놓여요.">
        <CodeBlock code={meta.code.import} copyLabel="import 줄 복사" />
      </CodeSubsection>

      <CodeSubsection
        level={level}
        title="Basic usage"
        description={
          placement === 'tab'
            ? '가장 짧은 사용 예예요. 다른 조합의 코드는 아래 Playground에서 옵션을 고르면 보여요.'
            : '가장 짧은 사용 예예요. 다른 조합은 위 Playground에서 옵션을 고르면 그 코드가 보여요.'
        }
      >
        <CodeBlock code={meta.code.usage} copyLabel="사용 예 복사" />
      </CodeSubsection>

      {playground && (
        <CodeSubsection
          level={level}
          title="Playground"
          description="옵션을 고르면 그 조합의 코드가 아래에 보여요. Design 탭의 Playground와 같은 조합을 보여요."
        >
          {playground}
        </CodeSubsection>
      )}

      <CodeSubsection
        level={level}
        title="Props"
        description={
          placement === 'tab'
            ? '코드에서 넘기는 값이에요. 화면에서 보이는 축과 값을 고르는 기준은 Design 탭의 Properties에 있어요.'
            : '코드에서 넘기는 값이에요. 아래 Properties는 화면에서 보이는 축과 값을 고르는 기준을 다뤄요.'
        }
      >
        <PropsTable name={meta.name} code={meta.code} />
      </CodeSubsection>
    </>
  )

  if (placement === 'tab') return sections
  return <div className="flex flex-col gap-10 md:gap-12">{sections}</div>
}
