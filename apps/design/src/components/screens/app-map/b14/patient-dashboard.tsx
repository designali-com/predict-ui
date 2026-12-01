import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, RowsCard, StatusRow, WhitePage } from "./parts"

export const title = "Patient dashboard"

// Figma 915:11633: the doctor's overview of Shivam K.: Form score 76 Steady,
// resting heart rate 58 bpm in range, sleep 7.2 h short last night, vitamin D
// 31 ng/mL in range, then Message patient.
export default function PatientDashboard() {
  return (
    <WhitePage title="Shivam K." lead="Overview" back={false}>
      <RowsCard>
        <StatusRow name="Form score" value="76" status="Steady" />
        <StatusRow name="Resting heart rate" value="58 bpm" status="In range" />
        <StatusRow name="Sleep" value="7.2 h" status="Short last night" tone="warning" />
        <StatusRow name="Vitamin D" value="31 ng/mL" status="In range" />
      </RowsCard>
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Message patient</PredictButton>
    </WhitePage>
  )
}
