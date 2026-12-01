import { LavenderCard } from "../../app-map/b01/parts"
import { ScoreRing, StatusChip } from "../../app-map/b05/parts"

// Shared parts of reference phone batch 10: the plain "white" reference pages
// (status bar, back tile, 30px title and lead, lavender cards 16px apart over
// the violet band, the five-tab dock), the centred prompt (120px lavender disc,
// 28px title, its line, the violet action and the lavender one) and the Form
// ring card. The app map already builds these frames (app-map b05 / b11), so
// their parts are imported read-only from there.

export { GoodToKnow, LavenderCard, MeasureList, type MeasureRow } from "../../app-map/b01/parts"
export { Hairline, SummaryCard, SwitchRow } from "../../app-map/b05/parts"
export { CentredState, SoftAction, StatusChip, WhiteField, WhitePage, type DockTab } from "../../app-map/b11/parts"

/** The lavender card with the 240px ring at 76, its label and the status chip. */
export function RingCard({ label, status }: { label: string; status: string }) {
  return (
    <LavenderCard padding="lg" className="items-center gap-3">
      <ScoreRing score={76} label={label} />
      <StatusChip>{status}</StatusChip>
    </LavenderCard>
  )
}
