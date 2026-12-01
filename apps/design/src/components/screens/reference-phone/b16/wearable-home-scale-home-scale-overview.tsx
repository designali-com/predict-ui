import { DropletIcon, GaugeIcon } from "lucide-react"

import { MeasureListPage } from "./parts"

export const title = "Wearable: Home scale / Home scale overview"

// Figma 903:8366: the home scale's latest readings (body fat 21 %, fat-free mass 57 kg, body water 55 %), then "Good to know".
export default function WearableHomeScaleOverview() {
  return (
    <MeasureListPage
      title="Home scale"
      lead="Latest readings"
      rows={[
        { icon: <GaugeIcon />, title: "Body fat", meta: "21 %" },
        { icon: <GaugeIcon />, title: "Fat-free mass", meta: "57 kg" },
        { icon: <DropletIcon />, title: "Body water", meta: "55 %" },
      ]}
    />
  )
}
