import { ThermometerIcon } from "lucide-react"

import { GoodToKnow, MeasureList, WhitePage } from "./parts"

export const title = "Wearable: Temperature / Temperature overview"

// Figma 903:7266: Temperature, last night and today. Wrist deviation +0.1 C,
// skin deviation +0.2 C, body temperature 36.7 C, then a Good to know note.
const ROWS = [
  { title: "Wrist deviation", meta: "+0.1 C" },
  { title: "Skin deviation", meta: "+0.2 C" },
  { title: "Body temperature", meta: "36.7 C" },
]

export default function WearableTemperatureOverview() {
  return (
    <WhitePage title="Temperature" lead="Last night and today">
      <MeasureList rows={ROWS.map((row) => ({ ...row, icon: <ThermometerIcon strokeWidth={1.75} /> }))} />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
