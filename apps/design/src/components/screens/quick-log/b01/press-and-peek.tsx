import { DailyBriefCard, TodayScene } from "./parts"

export const title = "Press and peek"

// Figma 1096:5991: the finger down on the PREDICT button, which fills violet before the pod opens.
export default function PressAndPeek() {
  return (
    <TodayScene pills={358} today="brand" ask="open">
      <DailyBriefCard />
    </TodayScene>
  )
}
