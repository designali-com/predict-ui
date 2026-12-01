import { MoonIcon } from "lucide-react"

import { GoodToKnow, MeasureList } from "../b01/parts"
import { WhitePage } from "../b05/parts"
import { Dimmed } from "./parts"

export const title = "Sleep overview"

// Figma 915:3949: Sleep, last night and today: time asleep 7 h 12 m, sleep
// stages (4 stages) and sleep efficiency 91 %, each opening its own page,
// then a note. Figma shows the whole frame at 40%.
export default function SleepOverview() {
  return (
    <Dimmed>
      <WhitePage title="Sleep" lead="Last night and today">
        <MeasureList
          rows={[
            { icon: <MoonIcon strokeWidth={1.5} />, title: "Time asleep", meta: "7 h 12 m" },
            { icon: <MoonIcon strokeWidth={1.5} />, title: "Sleep stages", meta: "4 stages" },
            { icon: <MoonIcon strokeWidth={1.5} />, title: "Sleep efficiency", meta: "91 %" },
          ]}
        />
        <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      </WhitePage>
    </Dimmed>
  )
}
