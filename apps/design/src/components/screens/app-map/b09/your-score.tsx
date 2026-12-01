import { GoodToKnow, LavenderCard } from "../b01/parts"
import { ScoreRing } from "../b02/parts"
import { FlowPage, StatusChip } from "../b04/parts"

export const title = "Your score"

// Figma 915:5391: Predict White score for today: 76 out of 100 in the ring,
// marked In range, and a Good to know note.
// (The frame is dimmed in the app map, marking a gap; it is built at full strength.)

export default function YourScore() {
  return (
    <FlowPage title="Your score" lead="Today">
      <LavenderCard padding="lg" className="items-center gap-3">
        <ScoreRing value="76" unit="out of 100" fraction={0.76} stroke={16} />
        <StatusChip>In range</StatusChip>
      </LavenderCard>
      <GoodToKnow>Placeholder values for design review.</GoodToKnow>
    </FlowPage>
  )
}
