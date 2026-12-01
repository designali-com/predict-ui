import { GaugeIcon, WatchIcon } from "lucide-react"

import { MeasureList, PlaceholderNote, WhitePage } from "./parts"

export const title = "Doctor: wearable data / Device status"

// Figma 903:9581: Shivam K.'s devices and when each last synced.
export default function DoctorWearableDataDeviceStatus() {
  return (
    <WhitePage title="Devices" lead="Shivam K." back={false}>
      <MeasureList
        rows={[
          { icon: <WatchIcon />, title: "Apple Watch", meta: "Synced today" },
          { icon: <GaugeIcon />, title: "Home scale", meta: "Synced 2 days ago" },
        ]}
      />
      <PlaceholderNote />
    </WhitePage>
  )
}
