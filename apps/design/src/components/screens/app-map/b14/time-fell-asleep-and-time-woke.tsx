import { GoodToKnow, RowsCard, StatusRow, WhitePage } from "./parts"

export const title = "Time fell asleep and time woke"

// Figma 915:4275: Fell asleep and woke over the last 5 nights: fell asleep
// 11:10 pm and woke 6:20 am, both Steady.
export default function TimeFellAsleepAndTimeWoke() {
  return (
    <WhitePage title="Fell asleep and woke" lead="Last 5 nights">
      <RowsCard>
        <StatusRow name="Fell asleep" value="11:10 pm" status="Steady" />
        <StatusRow name="Woke" value="6:20 am" status="Steady" />
      </RowsCard>
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
