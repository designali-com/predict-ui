import { DailyBriefCard, TodayScene } from "./parts"

export const title = "1 Today, mark button at rest"

// Figma 939:977: Today with the daily brief, the PREDICT button in the dock at rest.
export default function TodayMarkButtonAtRest() {
  return (
    <TodayScene today="brand" ask="rest">
      <DailyBriefCard />
    </TodayScene>
  )
}
