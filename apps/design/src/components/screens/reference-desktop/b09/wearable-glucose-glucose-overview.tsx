import { DropletIcon } from "lucide-react"

import { DesktopPage, GoodToKnow, PLACEHOLDER, RowsCard, WideLayout } from "./parts"

export const title = "Wearable: Glucose / Glucose overview"

// Figma 903:20333: glucose overview. General glucose 96, Fasting 92 and 1 h after meal 128 mg/dL, and a Good to know note.
export default function WearableGlucoseGlucoseOverview() {
  return (
    <DesktopPage>
      <WideLayout title="Glucose" lead="Latest readings" side={<GoodToKnow>{PLACEHOLDER}</GoodToKnow>}>
        <RowsCard
          tile={false}
          rows={[
            { icon: <DropletIcon strokeWidth={1.5} />, title: "General glucose", meta: "96 mg/dL" },
            { icon: <DropletIcon strokeWidth={1.5} />, title: "Fasting", meta: "92 mg/dL" },
            { icon: <DropletIcon strokeWidth={1.5} />, title: "1 h after meal", meta: "128 mg/dL" },
          ]}
        />
      </WideLayout>
    </DesktopPage>
  )
}
