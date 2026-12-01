import { Pill } from "lucide-react"

import { CardAction, FieldRow, LogCard, LogCardHeader, TodayScene } from "./parts"

export const title = "Dose card"

// Figma 1096:6542: the pod turned into the Dose card: magnesium due today, vitamin D, skip, and Mark magnesium taken.
export default function DoseCard() {
  return (
    <TodayScene pills={322} today="soft" ask="open">
      <LogCard label="Log a dose">
        <LogCardHeader icon={Pill} title="Dose" />
        <FieldRow label="Magnesium" value="Due today" />
        <FieldRow label="Vitamin D, 60,000 IU" value="Due" />
        <FieldRow label="Not taking it today" value="Skip" />
        <CardAction>Mark magnesium taken</CardAction>
      </LogCard>
    </TodayScene>
  )
}
