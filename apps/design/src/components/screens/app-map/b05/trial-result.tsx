import { ListGroup, ListRow } from "@workspace/ui/predict/app"

import { CardHead, TwinCard, TwinPage } from "../b01/parts"
import { StatusChip } from "./parts"

export const title = "Trial result"

// Figma 915:12913: a trial's before and after on the Twin page. Vitamin D 31
// to 38 (Up), Sleep 6.9 to 7.2 h (Up), HRV 52 to 52 (Same).
const ROWS = [
  { name: "Vitamin D", change: "31 to 38", status: "Up", tone: "success" },
  { name: "Sleep", change: "6.9 to 7.2 h", status: "Up", tone: "success" },
  { name: "HRV", change: "52 to 52", status: "Same", tone: "warning" },
] as const

export default function TrialResult() {
  return (
    <TwinPage header="back" contentClassName="pt-10">
      <TwinCard className="h-[326px] justify-between gap-0 px-[23px]">
        <CardHead title="Trial result" detail="Before and after." open="Open trial result" />
        <ListGroup>
          {ROWS.map((row) => (
            <ListRow
              key={row.name}
              static
              title={<span className="font-medium">{row.name}</span>}
              meta={row.change}
              trailing={<StatusChip tone={row.tone}>{row.status}</StatusChip>}
              className="gap-2.5 px-3 py-3.5"
            />
          ))}
        </ListGroup>
      </TwinCard>
    </TwinPage>
  )
}
