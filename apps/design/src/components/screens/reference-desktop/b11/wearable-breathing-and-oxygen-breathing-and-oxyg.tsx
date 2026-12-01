import { Droplet, Wind } from "lucide-react"

import { DesktopPage, GoodToKnow, RowsCard } from "./parts"

export const title = "Wearable: Breathing and oxygen / Breathing and oxygen overview"

// Figma 903:18533: breathing and oxygen on desktop, respiratory rate 14 /min, overnight SpO2 96 % and spot SpO2 97 %.
export default function WearableBreathingAndOxygenOverview() {
  return (
    <DesktopPage title="Breathing and oxygen" lead="Last night and today" aside={<GoodToKnow />}>
      <RowsCard
        rows={[
          { icon: <Wind />, title: "Respiratory rate", meta: "14 /min" },
          { icon: <Droplet />, title: "Overnight SpO2", meta: "96 %" },
          { icon: <Droplet />, title: "Spot SpO2", meta: "97 %" },
        ]}
      />
    </DesktopPage>
  )
}
