import { Droplet } from "lucide-react"

import { OverviewPage } from "./parts"

export const title = "Wearable: Breathing and oxygen / Breathing and oxygen overview"

// Figma 903:7116: Breathing and oxygen, last night and today: respiratory rate
// 14 /min, overnight SpO2 96 % and spot SpO2 97 %, each opening its page.
export default function WearableBreathingAndOxygenOverview() {
  return (
    <OverviewPage
      title="Breathing and oxygen"
      lead="Last night and today"
      rows={[
        { icon: <Droplet />, title: "Respiratory rate", meta: "14 /min" },
        { icon: <Droplet />, title: "Overnight SpO2", meta: "96 %" },
        { icon: <Droplet />, title: "Spot SpO2", meta: "97 %" },
      ]}
    />
  )
}
