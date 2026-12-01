import { Camera, Droplet, Heart } from "lucide-react"

import { GoodToKnow, MeasureList } from "../b01/parts"
import { FlowPage } from "../b04/parts"

export const title = "Shortcuts"

// Figma 915:1392: Quick log shortcuts: log water (1 tap), log meal (camera),
// log mood (1 tap), then "Good to know".

export default function Shortcuts() {
  return (
    <FlowPage title="Shortcuts" lead="Quick actions">
      <MeasureList
        rows={[
          { icon: <Droplet />, title: "Log water", meta: "1 tap" },
          { icon: <Camera />, title: "Log meal", meta: "Camera" },
          { icon: <Heart />, title: "Log mood", meta: "1 tap" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </FlowPage>
  )
}
