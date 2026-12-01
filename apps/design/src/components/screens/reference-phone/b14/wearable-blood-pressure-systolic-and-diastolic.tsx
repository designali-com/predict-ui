import { MetricDetailPage } from "./parts"

export const title = "Wearable: Blood pressure / Systolic and diastolic"

// Figma 903:8039: blood pressure 120/80 mmHg in the usual range, its 14-day line, Low / Average / High and "Good to know".
export default function WearableBloodPressureSystolicAndDiastolic() {
  return (
    <MetricDetailPage
      title="Systolic and diastolic"
      value="120/80"
      unit="mmHg"
      points={[80, 94, 54, 9, 7, 24, 88, 84, 108, 5, 74, 78, 12, 35]}
      low="108/70"
      average="120/80"
      high="132/86"
    />
  )
}
