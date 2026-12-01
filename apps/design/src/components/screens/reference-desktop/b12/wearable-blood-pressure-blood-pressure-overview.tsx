import { Heart, Plus } from "lucide-react"

import { DesktopPage, GoodToKnow, PLACEHOLDER, RowsCard } from "./parts"

export const title = "Wearable: Blood pressure / Blood pressure overview"

// Figma 903:20146: blood pressure overview, latest readings. Systolic and diastolic 120 / 80, an Add reading row, and a Good to know note.
export default function WearableBloodPressureOverview() {
  return (
    <DesktopPage title="Blood pressure" lead="Latest readings" aside={<GoodToKnow>{PLACEHOLDER}</GoodToKnow>}>
      <RowsCard
        rows={[
          { icon: <Heart strokeWidth={1.5} />, title: "Systolic and diastolic", meta: "120 / 80" },
          { icon: <Plus strokeWidth={1.5} />, title: "Add reading" },
        ]}
      />
    </DesktopPage>
  )
}
