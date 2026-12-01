import { Gauge } from "lucide-react"

import { Screen } from "../../screen"
import { AgeChips, LogPod, PodAction, PodField, PodHeader, QuickLogDock, TodayHero } from "./parts"

export const title = "Reading card"

// Figma 1096:6806: Today with the glass log pod open on a blood pressure reading (120 / 80, now).
export default function ReadingCard() {
  return (
    <Screen>
      <TodayHero />
      <AgeChips top={322} />
      <LogPod tone="dark" aria-label="Log a reading" className="bottom-[94px] p-[30px]">
        <PodHeader icon={Gauge} title="Reading" />
        <PodField label="Reading" value="Blood pressure" />
        <PodField label="Value" value="120 / 80" />
        <PodField label="When" value="Now" />
        <PodAction>Save reading</PodAction>
      </LogPod>
      <QuickLogDock tone="lavender" logOpen />
    </Screen>
  )
}
