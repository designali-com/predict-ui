import { GoodToKnow, LavenderCard } from "../b01/parts"
import { ScoreRing } from "../b02/parts"
import { FlowPage, StatusChip } from "./parts"

export const title = "First sync (60 percent)"

// Figma 915:3770: first run, syncing: the first sync at 60 percent in a violet
// ring, Working, and a Good to know note. No back button.

export default function FirstSync60Percent() {
  return (
    <FlowPage title="Syncing" lead="First sync" back={false}>
      <LavenderCard padding="lg" className="items-center gap-3">
        <div role="progressbar" aria-label="First sync" aria-valuemin={0} aria-valuemax={100} aria-valuenow={60}>
          <ScoreRing value="60" unit="percent" fraction={0.74} stroke={16} />
        </div>
        <StatusChip>Working</StatusChip>
      </LavenderCard>
      <GoodToKnow>Placeholder values for design review.</GoodToKnow>
    </FlowPage>
  )
}
