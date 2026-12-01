import { LockIcon } from "lucide-react"

import { MeasureListPage } from "./parts"

export const title = "Wearable: DXA (reserved) / DXA overview (reserved)"

// Figma 903:9060: the DXA scan, reserved for later. Body fat and lean mass both "Not available", then "Good to know".
export default function WearableDxaOverviewReserved() {
  return (
    <MeasureListPage
      title="DXA scan"
      lead="Reserved for later"
      rows={[
        { icon: <LockIcon />, title: "Body fat", meta: "Not available" },
        { icon: <LockIcon />, title: "Lean mass", meta: "Not available" },
      ]}
    />
  )
}
