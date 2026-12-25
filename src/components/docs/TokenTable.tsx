import { CopyValue } from '@/components/docs/CopyValue'
import type { TokenRow } from '@/lib/tokens'
import { Card } from '@/components/ui/card'

export function TokenTable({ rows }: { rows: TokenRow[] }) {
  return (
    <Card variant="surface" padding="none" className="gap-0 overflow-x-auto py-0">
      <table className="w-full text-left text-body-3-regular">
        <thead>
          <tr className="text-muted-foreground text-caption-1-regular">
            <th scope="col" className="px-3 py-2 text-caption-1-semibold">TOKEN</th>
            <th scope="col" className="px-3 py-2 text-caption-1-semibold">CSS VARIABLE</th>
            <th scope="col" className="px-3 py-2 text-caption-1-semibold">VALUE</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.cssVar}>
              <th scope="row" className="border-t px-3 py-3 text-body-3-semibold whitespace-nowrap">{row.name}</th>
              <td className="text-muted-foreground border-t px-1.5 py-1">
                <CopyValue value={row.cssVar} />
              </td>
              <td className="text-muted-foreground border-t px-1.5 py-1">
                {/* 값이 없으면 복사할 것도 없으므로 버튼을 두지 않는다 */}
                {row.value ? (
                  <CopyValue value={row.value} />
                ) : (
                  <span className="px-1.5 py-0.5">(정의되지 않음)</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  )
}
