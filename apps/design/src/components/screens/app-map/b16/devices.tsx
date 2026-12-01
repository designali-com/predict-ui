import { GaugeIcon, WatchIcon } from "lucide-react"

import { GoodToKnow, MeasureList, WhitePage } from "./parts"

export const title = "Devices"

// Figma 915:6184: You > Devices. The connected Apple Watch and home scale,
// both synced, each row opening its device.

export default function Devices() {
  return (
    <WhitePage title="Devices" lead="Connected">
      <MeasureList
        rows={[
          { icon: <WatchIcon />, title: "Apple Watch", meta: "Synced" },
          { icon: <GaugeIcon />, title: "Home scale", meta: "Synced" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
