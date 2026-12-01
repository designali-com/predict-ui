import { Droplet } from "lucide-react"

import { OverviewPage } from "./parts"

export const title = "Wearable: Glucose / Glucose overview"

// Figma 903:8104: Glucose, latest readings: general 96 mg/dL, fasting 92 mg/dL
// and 1 h after a meal 128 mg/dL, each opening its page.
export default function WearableGlucoseGlucoseOverview() {
  return (
    <OverviewPage
      title="Glucose"
      lead="Latest readings"
      rows={[
        { icon: <Droplet />, title: "General glucose", meta: "96 mg/dL" },
        { icon: <Droplet />, title: "Fasting", meta: "92 mg/dL" },
        { icon: <Droplet />, title: "1 h after meal", meta: "128 mg/dL" },
      ]}
    />
  )
}
