import { MetricPage } from "./parts"

export const title = "Wearable: Clinic analyser / Total body water"

const DAYS = [42, 41.82, 41.38, 40.48, 41.56, 40, 41.66, 40.38, 40.68, 41.6, 40.14, 40.8, 40.02, 42]

// Figma 903:21416: total body water on desktop, 41 L in the usual range, a 14-day line over the usual-range band, and low 40 / average 41 / high 42.
export default function WearableClinicAnalyserTotalBodyWater() {
  return <MetricPage title="Total body water" value="41" unit="L" values={DAYS} stats={["40", "41", "42"]} />
}
