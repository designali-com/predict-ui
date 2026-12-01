import { MetricDetailPage } from "./parts"

export const title = "Wearable: Clinic analyser / Phase angle"

// Figma 903:8741: phase angle at 6.4 deg in the usual range, its 14-day line, Low / Average / High and "Good to know".
export default function WearableClinicAnalyserPhaseAngle() {
  return (
    <MetricDetailPage
      title="Phase angle"
      value="6.4"
      unit="deg"
      points={[84.6, 58.2, 59.1, 58.2, 8, 90.1, 82.8, 89.2, 94.7, 25.3, 41.8, 112, 110.2, 108.4]}
      low="5.8"
      average="6.4"
      high="7.0"
    />
  )
}
