import { Check, X } from 'lucide-react'
import { Card } from '@/components/ui/card'

export function DoDont({ do: dos, dont: donts }: { do: string[]; dont: string[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Card variant="surface" className="gap-0 p-4 md:p-5">
        {/* success-on-tint를 쓴다 — 원래 success 색은 흰 바탕에서도 3.67:1이다 */}
        <p className="text-success-on-tint mb-3 flex items-center gap-1.5 text-caption-1-semibold">
          <Check size={13} aria-hidden /> DO
        </p>
        <ul className="flex flex-col gap-2">
          {dos.map((line) => (
            <li key={line} className="text-body-2-regular">
              {line}
            </li>
          ))}
        </ul>
      </Card>
      <Card variant="surface" className="gap-0 p-4 md:p-5">
        <p className="text-destructive mb-3 flex items-center gap-1.5 text-caption-1-semibold">
          <X size={13} aria-hidden /> DON'T
        </p>
        <ul className="flex flex-col gap-2">
          {donts.map((line) => (
            <li key={line} className="text-body-2-regular">
              {line}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}
