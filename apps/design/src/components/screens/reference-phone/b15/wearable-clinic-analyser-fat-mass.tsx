import { MetricDetail } from "./parts"

export const title = "Wearable: Clinic analyser / Fat mass"

// Figma 903:8601: Fat mass from the clinic analyser. 15.2 kg, in your usual range, the 14-day line, Low / Average / High and "Good to know".

export default function WearableClinicAnalyserFatMass() {
  return (
    <MetricDetail
      title="Fat mass"
      value="15.2"
      unit="kg"
      points={[112, 38.4, 57.9, 101, 23.2, 74.8, 8, 60.4, 21.5, 48.6, 56.2, 68, 96.8, 78.2]}
      low="14"
      average="15"
      high="16"
    />
  )
}
