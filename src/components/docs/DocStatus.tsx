import type { ComponentStatus } from '@/data/registry'
import { useLocation } from 'react-router'
import { findDoc } from '@/components/layout/nav-config'
import { cn } from '@/lib/utils'

/*
 * Badge와 같은, 15% 탄 배경 위에 글자를 얹는 칩 패턴이라 같은
 * on-tint 토큰을 쓴다 — Caption 1 Semibold(text-12)는 WCAG 4.5:1
 * 대상이고, 탄 배경 위에 원래 색을 그대로 쓰면 라이트에서 기준에
 * 못 미친다(review 1.91 · stable 3.06 · deprecated 3.64 · draft
 * 4.34였다). Badge와 마찬가지로 py-0.5를 py-0으로 낮춰 text-11일 때의
 * 높이(20px)를 그대로 지킨다.
 */
const STATUS_STYLE: Record<ComponentStatus, string> = {
  draft: 'bg-muted text-neutral-on-tint',
  review: 'bg-warning/15 text-warning-on-tint',
  stable: 'bg-success/15 text-success-on-tint',
  deprecated: 'bg-destructive/15 text-destructive-on-tint',
}

/** 문서 제목 아래에 붙는 표시. 컴포넌트 문서와 패턴 문서가 같은 줄을 쓴다 */
export function DocStatus({
  status,
  addedIn,
  changedIn,
  verified,
}: {
  status: ComponentStatus
  addedIn: string
  changedIn: string
  verified: boolean
}) {
  /*
   * 마지막으로 바뀐 버전과 날짜를 이 한 줄에 함께 적는다. 날짜는 nav-config의
   * updatedAt이다. 예전에는 날짜를 문서 끝에 따로 적어 두 표시가 같은 뜻인지 알 수 없었다.
   */
  const { pathname } = useLocation()
  const updatedAt = findDoc(pathname)?.updatedAt
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className={cn('text-caption-1-semibold rounded px-2 py-0', STATUS_STYLE[status])}>
        {status}
      </span>
      <span className="text-muted-foreground text-caption-1-regular">
        {addedIn}에 추가, {changedIn}에서 마지막 변경{updatedAt ? `(${updatedAt})` : ''},{' '}
        {verified ? '검증 완료' : '검증 필요'}
      </span>
    </div>
  )
}
