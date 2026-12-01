import { MetricPage } from "./parts"

export const title = "Wearable: Clinic analyser / Visceral fat area"

const DAYS = [74.7, 73.6, 72.2, 70.9, 75.8, 70.9, 70, 80.5, 90, 86.1, 73.6, 71.9, 83.5, 80.8]

// Figma 903:21546: visceral fat area on desktop, 78 cm2 in the usual range, a 14-day line and low 70 / average 78 / high 90.
export default function WearableClinicAnalyserVisceralFatArea() {
  return <MetricPage title="Visceral fat area" value="78" unit="cm2" values={DAYS} stats={["70", "78", "90"]} />
}
