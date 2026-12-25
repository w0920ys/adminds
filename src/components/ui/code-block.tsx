import * as React from 'react'
import { Check, Copy, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

/*
 * 복사해 가는 글(명령, 코드, 설정값)을 담는 상자. 복사 버튼은 늘 보인다 —
 * 마우스를 올려야 아이콘이 뜨면 터치 화면에서는 복사할 수 있다는 것을
 * 끝내 알 수 없기 때문이다. 아이콘만 두지 않고 '복사' 글자를 함께 둬서
 * Tooltip 없이도 뜻이 읽힌다.
 *
 * 글꼴은 font-mono(--font-mono 토큰), 크기는 text-14다. 본문(text-16) 안에서
 * 한 단계 내려 코드가 문장보다 튀지 않게 하고, 표 글자와 같은 단계라 문서의
 * 어느 자리에 놓여도 크기 단계가 하나 늘지 않는다.
 *
 * body는 한글을 어절 단위로 꺾고(word-break: keep-all) 긴 영문은 아무 자리에서나
 * 끊는다(overflow-wrap: anywhere). 코드에 그 규칙을 물려받으면 한 줄 명령이
 * 엉뚱한 자리에서 꺾여 복사해 갈 모양과 화면의 모양이 달라진다. 그래서 기본은
 * 줄을 바꾸지 않고(whitespace-pre) 상자 안에서 가로로 굴린다. wrap을 켜면
 * 공백 자리에서 줄을 바꾸고, 공백 없이 긴 주소만 아무 자리에서 끊는다.
 *
 * 폭은 놓인 자리를 채운다(w-full). 코드 칸은 w-0 flex-1로 남은 폭만 받는다 —
 * 줄을 바꾸지 않는 긴 한 줄의 폭이 상자의 최소 폭으로 올라가면, 내용 폭을 따라
 * 크기를 정하는 부모(가운데 정렬 격자, auto 열)가 그 폭만큼 화면 밖으로 밀려난다.
 * 칸 폭을 0에서 시작하게 해 긴 줄은 언제나 상자 안에서만 구른다.
 *
 * 면은 surface-raised다. 배경 층 규칙에서 구획(card) 안의 한 단계 뜬 묶음이고,
 * 흰 문서 위에서도 다크의 card 위에서도 한 층 위로 읽힌다.
 */

type CopyState = 'idle' | 'copied' | 'failed'

/* 복사 결과를 이만큼 보여 주고 되돌린다. 글자 하나를 읽기에 넉넉하고 다음 복사를 막지 않는다 */
const COPY_FEEDBACK_MS = 2000

function CodeBlock({
  code,
  title,
  wrap = false,
  copyLabel,
  className,
  ...props
}: Omit<React.ComponentProps<'div'>, 'children' | 'title'> & {
  /** 상자에 보이고 그대로 복사되는 글. 여러 줄이면 줄바꿈 문자로 잇는다 */
  code: string
  /** 상자 위 머리 줄의 이름. 없으면 머리 줄 없이 복사 버튼이 코드 오른쪽에 선다 */
  title?: string
  /** 상자 폭을 넘는 줄을 꺾는다. 기본은 꺾지 않고 가로로 굴린다 */
  wrap?: boolean
  /** 복사 버튼의 접근성 이름. 기본은 title이 있으면 '{title} 복사', 없으면 '코드 복사' */
  copyLabel?: string
}) {
  const [state, setState] = React.useState<CopyState>('idle')

  React.useEffect(() => {
    if (state === 'idle') return
    const timer = setTimeout(() => setState('idle'), COPY_FEEDBACK_MS)
    return () => clearTimeout(timer)
  }, [state])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setState('copied')
    } catch {
      /* 클립보드를 쓸 수 없는 환경이 있다. 조용히 넘기지 않고 실패를 보여 준다 */
      setState('failed')
    }
  }

  const copyButton = (
    <>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={copy}
        aria-label={copyLabel ?? (title ? `${title} 복사` : '코드 복사')}
        data-slot="code-block-copy"
        className="shrink-0"
      >
        {state === 'copied' && <Check className="text-success" aria-hidden />}
        {state === 'failed' && <X className="text-destructive" aria-hidden />}
        {state === 'idle' && <Copy aria-hidden />}
        {state === 'copied' ? '복사됨' : state === 'failed' ? '실패' : '복사'}
      </Button>
      <span aria-live="polite" className="sr-only">
        {state === 'copied' ? '복사했어요' : state === 'failed' ? '복사하지 못했어요' : ''}
      </span>
    </>
  )

  const pre = (
    <pre
      data-slot="code-block-code"
      tabIndex={wrap ? undefined : 0}
      className={cn(
        'w-0 min-w-0 flex-1 px-4 py-3 font-mono text-body-3-regular [tab-size:2] [word-break:normal] outline-none',
        'focus-visible:ring-ring/50 focus-visible:ring-2 focus-visible:ring-inset',
        /*
         * 가로 스크롤 막대는 border 색의 얇은 막대로 칠한다. 토큰에 color-scheme이
         * 없어 브라우저가 다크에서도 흰 막대를 그리는데, 코드 상자는 막대가
         * 늘 보이는 자리라 다크 화면에서 가장 밝은 것이 막대가 됐다.
         */
        wrap
          ? 'whitespace-pre-wrap [overflow-wrap:anywhere]'
          : 'overflow-x-auto whitespace-pre [scrollbar-color:var(--color-border)_transparent] [scrollbar-width:thin]',
      )}
    >
      <code>{code}</code>
    </pre>
  )

  return (
    <div
      data-slot="code-block"
      className={cn('bg-surface-raised text-foreground w-full min-w-0 rounded-lg border', className)}
      {...props}
    >
      {title ? (
        <>
          <div className="flex min-h-control items-center justify-between gap-2 border-b py-1 pr-2 pl-4">
            <span data-slot="code-block-title" className="text-muted-foreground truncate text-caption-1-regular">{title}</span>
            {copyButton}
          </div>
          <div className="flex">{pre}</div>
        </>
      ) : (
        <div className="flex items-start">
          {pre}
          <div className="flex shrink-0 items-center py-2 pr-2">{copyButton}</div>
        </div>
      )}
    </div>
  )
}

export { CodeBlock }
