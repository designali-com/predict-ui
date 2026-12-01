import { GoodToKnow } from "../b01/parts"
import { WhitePage } from "../b05/parts"
import { RowsCard, StageRow } from "./parts"

export const title = "Sleep stages"

// Figma 915:4036: Sleep stages, last night: Deep 1 h 24 m, REM 1 h 48 m and
// Light 3 h 40 m marked Normal, Awake 20 m marked Low, then a note.
export default function SleepStages() {
  return (
    <WhitePage title="Sleep stages" lead="Last night">
      <RowsCard>
        <StageRow name="Deep" time="1 h 24 m" status="Normal" />
        <StageRow name="REM" time="1 h 48 m" status="Normal" />
        <StageRow name="Light" time="3 h 40 m" status="Normal" />
        <StageRow name="Awake" time="20 m" status="Low" />
      </RowsCard>
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
