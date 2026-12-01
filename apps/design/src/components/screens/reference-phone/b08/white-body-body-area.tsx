import { DropletIcon } from "lucide-react"

import { GoodToKnow, MeasureList, WhitePage } from "./parts"

export const title = "White: Body / Body area"

// Figma 903:6759: Heart and vessels, 4 markers. LDL 102 mg/dL, HDL 54 mg/dL,
// Triglycerides 118 mg/dL in a lavender list, then "Good to know".

const MARKERS = [
  { title: "LDL", meta: "102 mg/dL" },
  { title: "HDL", meta: "54 mg/dL" },
  { title: "Triglycerides", meta: "118 mg/dL" },
]

export default function WhiteBodyBodyArea() {
  return (
    <WhitePage title="Heart and vessels" lead="4 markers">
      <MeasureList rows={MARKERS.map((marker) => ({ ...marker, icon: <DropletIcon strokeWidth={1.75} /> }))} />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
