import { Activity } from "lucide-react"

import { CardAction, FieldRow, LogCard, LogCardHeader, TodayScene } from "./parts"

export const title = "Exercise card"

// Figma 939:1623: the pod turned into the Exercise card: type, length and effort, then Save workout.
export default function ExerciseCard() {
  return (
    <TodayScene pills={false} today="soft" ask="card">
      <LogCard label="Log exercise">
        <LogCardHeader icon={Activity} title="Exercise" />
        <FieldRow label="Type" value="Strength" />
        <FieldRow label="Length" value="45 min" />
        <FieldRow label="Effort" value="Medium" />
        <CardAction>Save workout</CardAction>
      </LogCard>
    </TodayScene>
  )
}
