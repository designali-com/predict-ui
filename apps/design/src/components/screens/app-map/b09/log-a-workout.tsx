import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow } from "../b01/parts"
import { FlowPage, TintField } from "../b04/parts"

export const title = "Log a workout"

// Figma 915:1259: Quick log, workout: type Strength, length 45 min, effort Medium, a Good to know note and Save workout.

export default function LogAWorkout() {
  return (
    <FlowPage title="Log a workout" lead="Add what you did.">
      <TintField label="Type" defaultValue="Strength" />
      <TintField label="Length" inputMode="numeric" defaultValue="45 min" />
      <TintField label="Effort" defaultValue="Medium" />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Save workout</PredictButton>
    </FlowPage>
  )
}
