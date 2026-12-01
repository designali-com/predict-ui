import { MetricPage } from "./parts"

export const title = "Wearable: Blood pressure / Systolic and diastolic"

// Figma 903:20207: systolic and diastolic 120/80 mmHg, in your usual range, a 14-day line, and low 108/70 / average 120/80 / high 132/86.
const DAYS = [114, 110, 121, 131, 132, 128, 113, 114, 108, 132, 116, 115, 130, 125]

export default function WearableBloodPressureSystolicAndDiastolic() {
  return (
    <MetricPage
      title="Systolic and diastolic"
      value="120/80"
      unit="mmHg"
      values={DAYS}
      stats={["108/70", "120/80", "132/86"]}
    />
  )
}
