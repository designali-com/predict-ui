import { HeartIcon, MoonIcon } from "lucide-react"

import { OverviewPage } from "./parts"

export const title = "Wearable: HRV / HRV overview"

// Figma 903:6966: HRV, last night and today. SDNN 48 ms, Overnight RMSSD 52 ms,
// Spot RMSSD 44 ms, and a Good to know note.
export default function WearableHrvHrvOverview() {
  return (
    <OverviewPage
      title="HRV"
      lead="Last night and today"
      rows={[
        { icon: <HeartIcon />, title: "SDNN", meta: "48 ms" },
        { icon: <MoonIcon />, title: "Overnight RMSSD", meta: "52 ms" },
        { icon: <HeartIcon />, title: "Spot RMSSD", meta: "44 ms" },
      ]}
    />
  )
}
