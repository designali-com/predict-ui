import { MetricDetail } from "./parts"

export const title = "Wearable: Clinic analyser / Total body water"

// Figma 903:8706: Total body water from the clinic analyser. 41 L, in your usual range, the 14-day line, Low / Average / High and "Good to know".

export default function WearableClinicAnalyserTotalBodyWater() {
  return (
    <MetricDetail
      title="Total body water"
      value="41"
      unit="L"
      points={[8, 17.4, 40.2, 87, 30.9, 112, 25.7, 92.2, 76.6, 28.8, 104.7, 70.4, 111, 8]}
      low="40"
      average="41"
      high="42"
    />
  )
}
