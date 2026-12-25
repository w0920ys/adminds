import { CopyValue } from '@/components/docs/CopyValue'
import type { TokenRow } from '@/lib/tokens'
import { Card } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

/** 토큰 목록 표. label은 표 영역의 이름으로 스크린리더가 읽는다 */
export function TokenTable({ rows, label = '토큰 목록' }: { rows: TokenRow[]; label?: string }) {
  return (
    <Card variant="surface" padding="none" className="gap-0 py-0">
      <Table density="compact" label={label}>
        <TableHeader>
          <TableRow>
            <TableHead>TOKEN</TableHead>
            <TableHead>CSS VARIABLE</TableHead>
            <TableHead>VALUE</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.cssVar}>
              <TableHead scope="row" className="text-foreground text-body-3-semibold whitespace-nowrap">{row.name}</TableHead>
              <TableCell className="text-muted-foreground px-1.5 whitespace-normal">
                <CopyValue value={row.cssVar} />
              </TableCell>
              <TableCell className="text-muted-foreground px-1.5 whitespace-normal">
                {/* 값이 없으면 복사할 것도 없으므로 버튼을 두지 않는다 */}
                {row.value ? (
                  <CopyValue value={row.value} />
                ) : (
                  <span className="px-1.5 py-0.5">(정의되지 않음)</span>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  )
}
