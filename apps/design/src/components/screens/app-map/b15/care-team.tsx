import { UserRound } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, MeasureList, WhitePage } from "./parts"

export const title = "Care team"

// Figma 915:5947: your doctors, Dr. Mehta (Physician) and Dr. Rao
// (Nutrition), "Good to know", Book a visit, and the dock on You.

export default function CareTeam() {
  return (
    <WhitePage title="Care team" lead="Your doctors" back={false} dock="you">
      <MeasureList
        rows={[
          { icon: <UserRound />, title: "Dr. Mehta", meta: "Physician" },
          { icon: <UserRound />, title: "Dr. Rao", meta: "Nutrition" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Book a visit</PredictButton>
    </WhitePage>
  )
}
