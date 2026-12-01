import { GaugeIcon } from "lucide-react"

import { GoodToKnow, MeasureList } from "../b01/parts"
import { WhitePage } from "./parts"

export const title = "Weight and body history (read-only)"

// Figma 915:6928: weight and body from a wearable, history only. Weight
// 72.4 kg and Body fat 21 % in one card, then Good to know.
export default function WeightAndBodyHistoryReadOnly() {
  return (
    <WhitePage title="Weight and body" lead="History, read only">
      <MeasureList
        rows={[
          { icon: <GaugeIcon />, title: "Weight", meta: "72.4 kg" },
          { icon: <GaugeIcon />, title: "Body fat", meta: "21 %" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
