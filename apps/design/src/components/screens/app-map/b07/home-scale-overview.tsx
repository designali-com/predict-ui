import { Droplet, Gauge } from "lucide-react"

import { GoodToKnow, MeasureList, PlainPage } from "./parts"

export const title = "Home scale overview"

// Figma 915:6974: Home scale, latest readings. Body fat 21 %, fat-free mass
// 57 kg and body water 55 %, with a Good to know note.
export default function HomeScaleOverview() {
  return (
    <PlainPage title="Home scale" lead="Latest readings" back>
      <MeasureList
        rows={[
          { icon: <Gauge />, title: "Body fat", meta: "21 %" },
          { icon: <Gauge />, title: "Fat-free mass", meta: "57 kg" },
          { icon: <Droplet />, title: "Body water", meta: "55 %" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </PlainPage>
  )
}
