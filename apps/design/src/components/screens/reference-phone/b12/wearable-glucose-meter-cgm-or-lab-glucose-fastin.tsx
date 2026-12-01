import { Droplet } from "lucide-react"

import { OverviewPage } from "./parts"

export const title = "Wearable: Glucose / Meter, CGM or lab glucose (fasting, 1 h, 2 h, other)"

// Figma 903:8180: Glucose by timing from a meter, CGM or lab: fasting 92, 1 h
// 128, 2 h 110 and other 99 mg/dL, each opening its page.
export default function WearableGlucoseMeterCgmOrLabGlucose() {
  return (
    <OverviewPage
      title="Glucose by timing"
      lead="Meter, CGM or lab"
      rows={[
        { icon: <Droplet />, title: "Fasting", meta: "92 mg/dL" },
        { icon: <Droplet />, title: "1 h", meta: "128 mg/dL" },
        { icon: <Droplet />, title: "2 h", meta: "110 mg/dL" },
        { icon: <Droplet />, title: "Other", meta: "99 mg/dL" },
      ]}
    />
  )
}
