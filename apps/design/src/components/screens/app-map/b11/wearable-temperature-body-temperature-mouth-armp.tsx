import { ThermometerIcon } from "lucide-react"

import { GoodToKnow, MeasureList, WhitePage } from "./parts"

export const title = "Wearable: Temperature / Body temperature (mouth, armpit, ear, forehead, unknown)"

// Figma 915:3463: Body temperature, "Where was it taken?". Mouth 36.8 C, Armpit
// 36.4 C, Ear 36.9 C, Forehead 36.6 C and Unknown 36.7 C, then a note.

const SITES = [
  { title: "Mouth", meta: "36.8 C" },
  { title: "Armpit", meta: "36.4 C" },
  { title: "Ear", meta: "36.9 C" },
  { title: "Forehead", meta: "36.6 C" },
  { title: "Unknown", meta: "36.7 C" },
]

export default function BodyTemperatureSites() {
  return (
    <WhitePage title="Body temperature" lead="Where was it taken?">
      <MeasureList rows={SITES.map((site) => ({ ...site, icon: <ThermometerIcon strokeWidth={1.75} /> }))} />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
