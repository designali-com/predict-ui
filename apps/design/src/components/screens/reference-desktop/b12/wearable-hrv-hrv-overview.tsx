import { Heart, Moon } from "lucide-react"

import { DesktopPage, GoodToKnow, PLACEHOLDER, RowsCard } from "./parts"

export const title = "Wearable: HRV / HRV overview"

// Figma 903:18263: HRV overview, last night and today. SDNN 48 ms, overnight RMSSD 52 ms, spot RMSSD 44 ms, and a Good to know note.
export default function WearableHrvOverview() {
  return (
    <DesktopPage title="HRV" lead="Last night and today" aside={<GoodToKnow>{PLACEHOLDER}</GoodToKnow>}>
      <RowsCard
        rows={[
          { icon: <Heart strokeWidth={1.5} />, title: "SDNN", meta: "48 ms" },
          { icon: <Moon strokeWidth={1.5} />, title: "Overnight RMSSD", meta: "52 ms" },
          { icon: <Heart strokeWidth={1.5} />, title: "Spot RMSSD", meta: "44 ms" },
        ]}
      />
    </DesktopPage>
  )
}
