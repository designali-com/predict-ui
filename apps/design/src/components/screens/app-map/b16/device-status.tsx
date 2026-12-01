import { GaugeIcon, WatchIcon } from "lucide-react"

import { GoodToKnow, MeasureList, WhitePage } from "./parts"

export const title = "Device status"

// Figma 915:12111: Doctor view of Shivam K.'s devices. Apple Watch synced
// today, the home scale 2 days ago, each row opening its device.

export default function DeviceStatus() {
  return (
    <WhitePage title="Devices" lead="Shivam K." back={false}>
      <MeasureList
        rows={[
          { icon: <WatchIcon />, title: "Apple Watch", meta: "Synced today" },
          { icon: <GaugeIcon />, title: "Home scale", meta: "Synced 2 days ago" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
