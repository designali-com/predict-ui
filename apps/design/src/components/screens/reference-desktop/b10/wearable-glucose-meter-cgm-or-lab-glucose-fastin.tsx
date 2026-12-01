import { Droplet } from "lucide-react"

import { DesktopPage, GoodToKnow, RowsCard } from "./parts"

export const title = "Wearable: Glucose / Meter, CGM or lab glucose (fasting, 1 h, 2 h, other)"

const TIMINGS = [
  { timing: "Fasting", value: "92 mg/dL" },
  { timing: "1 h", value: "128 mg/dL" },
  { timing: "2 h", value: "110 mg/dL" },
  { timing: "Other", value: "99 mg/dL" },
]

// Figma 903:20469: glucose by timing on desktop (meter, CGM or lab), fasting, 1 h, 2 h and other, each with its last reading.
export default function WearableGlucoseByTiming() {
  return (
    <DesktopPage title="Glucose by timing" lead="Meter, CGM or lab" aside={<GoodToKnow />}>
      <RowsCard rows={TIMINGS.map(({ timing, value }) => ({ icon: <Droplet />, title: timing, meta: value }))} />
    </DesktopPage>
  )
}
