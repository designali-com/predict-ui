import { MetricDetail } from "./parts"

export const title = "Wearable: Clinic analyser / Skeletal muscle"

// Figma 903:8671: Skeletal muscle from the clinic analyser. 31 kg, in your usual range, the 14-day line, Low / Average / High and "Good to know".

export default function WearableClinicAnalyserSkeletalMuscle() {
  return (
    <MetricDetail
      title="Skeletal muscle"
      value="31"
      unit="kg"
      points={[8, 95.4, 86, 62.1, 106.8, 10.1, 29.8, 74.6, 70.4, 60, 93.3, 100.6, 29.8, 112]}
      low="30"
      average="31"
      high="32"
    />
  )
}
