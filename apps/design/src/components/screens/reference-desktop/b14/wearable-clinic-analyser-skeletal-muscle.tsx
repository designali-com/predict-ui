import { MetricPage } from "./parts"

export const title = "Wearable: Clinic analyser / Skeletal muscle"

const DAYS = [32, 30.32, 30.5, 30.96, 30.1, 31.96, 31.58, 30.72, 30.8, 31, 30.36, 30.22, 31.58, 30]

// Figma 903:21351: skeletal muscle on desktop, 31 kg in the usual range, a 14-day line over the usual-range band, and low 30 / average 31 / high 32.
export default function WearableClinicAnalyserSkeletalMuscle() {
  return <MetricPage title="Skeletal muscle" value="31" unit="kg" values={DAYS} stats={["30", "31", "32"]} />
}
