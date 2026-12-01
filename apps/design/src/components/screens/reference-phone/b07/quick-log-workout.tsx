import { FlowPage, GoodToKnow, PLACEHOLDER_NOTE, PredictButton, TintField } from "./parts"

export const title = "Quick log / Workout"

// Figma 903:5377: quick log of a workout. "Log a workout": type
// Strength, length 45 min, effort Medium, Good to know and Save workout.
export default function QuickLogWorkout() {
  return (
    <FlowPage title="Log a workout" lead="Add what you did.">
      <TintField label="Type" defaultValue="Strength" />
      <TintField label="Length" defaultValue="45 min" />
      <TintField label="Effort" defaultValue="Medium" />
      <GoodToKnow>{PLACEHOLDER_NOTE}</GoodToKnow>
      <PredictButton block>Save workout</PredictButton>
    </FlowPage>
  )
}
