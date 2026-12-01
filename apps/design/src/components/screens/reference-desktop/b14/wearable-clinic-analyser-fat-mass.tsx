import { MetricPage } from "./parts"

export const title = "Wearable: Clinic analyser / Fat mass"

const DAYS = [14, 15.41, 15.04, 14.21, 15.71, 14.72, 16, 14.99, 15.74, 15.22, 15.07, 14.85, 14.29, 14.65]

// Figma 903:21221: fat mass on desktop, 15.2 kg in the usual range, a 14-day line over the usual-range band, and low 14 / average 15 / high 16.
export default function WearableClinicAnalyserFatMass() {
  return <MetricPage title="Fat mass" value="15.2" unit="kg" values={DAYS} stats={["14", "15", "16"]} />
}
