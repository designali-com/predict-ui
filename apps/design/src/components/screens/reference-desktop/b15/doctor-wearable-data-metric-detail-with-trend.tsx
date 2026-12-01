import { MetricPage } from "./parts"

export const title = "Doctor: wearable data / Metric detail with trend"

const DAYS = [61.1, 55.1, 55, 61.7, 61.1, 58.3, 61.9, 61.8, 60.6, 58.2, 62, 61.9, 61.8, 61.6]

// Figma 903:22992: the doctor's view of resting heart rate, 58 bpm in patient range, a 14-day line and low 55 / average 58 / high 62.
export default function DoctorWearableDataMetricDetailWithTrend() {
  return (
    <MetricPage
      doctor
      title="Resting heart rate"
      value="58"
      unit="bpm"
      values={DAYS}
      stats={["55", "58", "62"]}
      status="In patient range"
      note="Placeholder values. Estimated screen."
    />
  )
}
