import { GaugeIcon } from "lucide-react"

import { MeasureListPage } from "./parts"

export const title = "Wearable: Weight and body (generic) / Weight and body history (read-only)"

// Figma 903:8330: weight and body history, read only. Weight 72.4 kg and body fat 21 %, then "Good to know".
export default function WearableWeightAndBodyHistory() {
  return (
    <MeasureListPage
      title="Weight and body"
      lead="History, read only"
      rows={[
        { icon: <GaugeIcon />, title: "Weight", meta: "72.4 kg" },
        { icon: <GaugeIcon />, title: "Body fat", meta: "21 %" },
      ]}
    />
  )
}
