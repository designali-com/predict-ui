import { MetricDetailPage } from "./parts"

export const title = "Wearable: Clinic analyser / Visceral fat area"

// Figma 903:8776: visceral fat area at 78 cm2 in the usual range, its 14-day line, Low / Average / High and "Good to know".
export default function WearableClinicAnalyserVisceralFatArea() {
  return (
    <MetricDetailPage
      title="Visceral fat area"
      value="78"
      unit="cm2"
      points={[87.7, 93.5, 100.3, 107.1, 81.9, 107.1, 112, 57.6, 8, 28.4, 93.5, 102.3, 42, 55.6]}
      low="70"
      average="78"
      high="90"
    />
  )
}
