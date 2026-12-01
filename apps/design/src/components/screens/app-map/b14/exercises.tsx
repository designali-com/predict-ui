import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, TableCard, WhitePage } from "./parts"

export const title = "Exercises"

// Figma 915:11768: exercises assigned this week: squat 3 x 8 and row 3 x 10
// done, plank 3 x 40 s not done, then Assign exercise.
export default function Exercises() {
  return (
    <WhitePage title="Exercises" lead="Assigned this week" back={false}>
      <TableCard
        label="Exercises assigned this week"
        columns={["Exercise", "Sets", "Done"]}
        rows={[
          ["Squat", "3 x 8", "Yes"],
          ["Row", "3 x 10", "Yes"],
          ["Plank", "3 x 40 s", "No"],
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Assign exercise</PredictButton>
    </WhitePage>
  )
}
