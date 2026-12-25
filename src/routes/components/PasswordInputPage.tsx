import type { ComponentProps, ReactNode } from 'react'
import { Bounds } from '@/components/docs/Bounds'
import { ComponentPage } from '@/components/docs/ComponentPage'
import type { RenderOptions } from '@/components/docs/PropertyBlock'
import { Input } from '@/components/ui/input'
import { PasswordInput } from '@/components/ui/password-input'
import { getComponent } from '@/data/registry'
import { Placeholder } from '@/routes/Placeholder'
import { cn } from '@/lib/utils'

type PasswordInputSize = ComponentProps<typeof PasswordInput>['size']

/*
 * 폭은 PasswordInput을 감싼 그릇이 정한다 — className은 안의 Input에
 * 내려가므로 거기에 폭을 주면 토글이 입력 칸 밖에 남는다.
 */
function renderPasswordInput(options: RenderOptions) {
  const { size, state } = options
  return (
    <div className="w-48">
      <PasswordInput
        size={size as PasswordInputSize}
        aria-label="비밀번호"
        defaultValue="password123"
        disabled={state === 'disabled'}
        aria-invalid={state === 'invalid' || undefined}
      />
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * 예시 조합
 *
 * 목업 상자를 그리지 않는다. 아래 조각은 모두 실제 PasswordInput과
 * 시스템 유틸리티만으로 만든 어드민 화면의 한 조각이다.
 * ------------------------------------------------------------------ */

/** 라벨 + 입력 + 도움말 한 덩어리. 여러 예시가 이 조합을 공유한다 */
function Field({
  label,
  htmlFor,
  help,
  error,
  className,
  children,
}: {
  label: string
  htmlFor: string
  help?: string
  error?: string
  className?: string
  children: ReactNode
}) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={htmlFor} className="text-label-1-medium">
        {label}
      </label>
      {children}
      {error ? (
        <p className="text-destructive text-caption-1-regular">{error}</p>
      ) : (
        help && <p className="text-muted-foreground text-caption-1-regular">{help}</p>
      )}
    </div>
  )
}

function renderGuidelineExample(guidelineId: string, kind: 'do' | 'dont'): ReactNode {
  switch (guidelineId) {
    case 'autocomplete':
      return kind === 'do' ? (
        <div className="flex w-56 flex-col gap-3">
          <Field label="현재 비밀번호" htmlFor="pg-ac-do-current">
            <PasswordInput id="pg-ac-do-current" autoComplete="current-password" />
          </Field>
          <Field label="새 비밀번호" htmlFor="pg-ac-do-new">
            <PasswordInput id="pg-ac-do-new" autoComplete="new-password" />
          </Field>
        </div>
      ) : (
        <div className="flex w-56 flex-col gap-3">
          <Field label="현재 비밀번호" htmlFor="pg-ac-dont-current">
            <PasswordInput id="pg-ac-dont-current" />
          </Field>
          <Field label="새 비밀번호" htmlFor="pg-ac-dont-new">
            <PasswordInput id="pg-ac-dont-new" />
          </Field>
        </div>
      )

    case 'rule-before-error':
      return kind === 'do' ? (
        <Field
          label="새 비밀번호"
          htmlFor="pg-rule-do"
          help="8자 이상, 영문과 숫자를 함께 씁니다"
          className="w-56"
        >
          <PasswordInput id="pg-rule-do" autoComplete="new-password" />
        </Field>
      ) : (
        <Field
          label="새 비밀번호"
          htmlFor="pg-rule-dont"
          error="8자 이상, 영문과 숫자를 함께 써야 합니다"
          className="w-56"
        >
          <PasswordInput id="pg-rule-dont" autoComplete="new-password" aria-invalid defaultValue="abc" />
        </Field>
      )

    default:
      return null
  }
}

function renderExample(exampleId: string): ReactNode {
  switch (exampleId) {
    case 'login-form':
      return (
        <div className="flex w-64 flex-col gap-3">
          <Field label="이메일" htmlFor="ex-login-email">
            <Input id="ex-login-email" type="email" autoComplete="username" placeholder="name@company.com" />
          </Field>
          <Field label="비밀번호" htmlFor="ex-login-password">
            <PasswordInput id="ex-login-password" autoComplete="current-password" />
          </Field>
        </div>
      )

    case 'change-password':
      return (
        <div className="flex w-64 flex-col gap-3">
          <Field label="현재 비밀번호" htmlFor="ex-change-current">
            <PasswordInput id="ex-change-current" autoComplete="current-password" />
          </Field>
          <Field label="새 비밀번호" htmlFor="ex-change-new" help="8자 이상, 영문과 숫자를 함께 씁니다">
            <PasswordInput id="ex-change-new" autoComplete="new-password" />
          </Field>
        </div>
      )

    case 'invalid':
      return (
        <Field
          label="비밀번호"
          htmlFor="ex-invalid"
          error="비밀번호가 맞지 않습니다"
          className="w-56"
        >
          <PasswordInput id="ex-invalid" aria-invalid defaultValue="password12" autoComplete="current-password" />
        </Field>
      )

    case 'disabled':
      return (
        <Field label="비밀번호" htmlFor="ex-disabled" className="w-56">
          <PasswordInput id="ex-disabled" disabled defaultValue="password123" />
        </Field>
      )

    case 'narrow-screen':
      return (
        <div className="flex flex-col gap-2">
          <Bounds className="w-40">
            <PasswordInput aria-label="비밀번호" defaultValue="a-very-long-password-1234" />
          </Bounds>
          <p className="text-muted-foreground text-caption-1-regular">
            점선은 컨테이너 폭입니다. 값이 길어도 토글은 오른쪽 끝에 남습니다.
          </p>
        </div>
      )

    default:
      return null
  }
}

/*
 * 토글은 PasswordInput 안에서 그려지므로 data-anatomy를 직접 달 수
 * 없다. 같은 자리(오른쪽 끝, 폭 w-9)에 포인터를 막은 빈 표식을 겹쳐
 * 해부도가 그 부위를 가리키게 한다.
 */
function AnatomyPreview() {
  return (
    <div className="relative w-48" data-anatomy="container">
      <PasswordInput data-anatomy="value" aria-label="비밀번호" defaultValue="password123" />
      <span data-anatomy="toggle" aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-9" />
    </div>
  )
}

export function PasswordInputPage() {
  const meta = getComponent('password-input')
  if (!meta) return <Placeholder title="Password Input 메타를 찾을 수 없습니다" />

  return (
    <ComponentPage
      meta={meta}
      render={renderPasswordInput}
      preview={<AnatomyPreview />}
      renderGuidelineExample={renderGuidelineExample}
      renderExample={renderExample}
    />
  )
}
