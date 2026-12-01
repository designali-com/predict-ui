import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, TableCard, WhitePage } from "./parts"

export const title = "Prescriptions"

// Figma 915:11809: active prescriptions: vitamin D 60,000 IU weekly until Jan,
// Predict + 1 scoop daily until Feb, then New prescription.
export default function Prescriptions() {
  return (
    <WhitePage title="Prescriptions" lead="Active" back={false}>
      <TableCard
        label="Active prescriptions"
        columns={["Medicine", "Dose", "Until"]}
        rows={[
          ["Vitamin D", "60,000 IU weekly", "Jan"],
          ["Predict +", "1 scoop daily", "Feb"],
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>New prescription</PredictButton>
    </WhitePage>
  )
}
