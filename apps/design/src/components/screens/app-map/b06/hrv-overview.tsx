import { HeartIcon, MoonIcon } from "lucide-react"

import { GoodToKnow, MeasureList, MeasuresPage } from "../b01/parts"

export const title = "HRV overview"

// Figma 915:2287: HRV, last night and today: SDNN 48 ms, overnight RMSSD
// 52 ms and spot RMSSD 44 ms, each opening its own page, then a note.
export default function HrvOverview() {
  return (
    <MeasuresPage title="HRV" lead="Last night and today">
      <MeasureList
        rows={[
          { icon: <HeartIcon strokeWidth={1.5} />, title: "SDNN", meta: "48 ms" },
          { icon: <MoonIcon strokeWidth={1.5} />, title: "Overnight RMSSD", meta: "52 ms" },
          { icon: <HeartIcon strokeWidth={1.5} />, title: "Spot RMSSD", meta: "44 ms" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </MeasuresPage>
  )
}
