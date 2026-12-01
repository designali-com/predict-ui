import { MetricPage } from "./parts"

export const title = "Wearable: Clinic analyser / Fat-free mass"

const DAYS = [57.21, 56, 56.33, 57.24, 57.67, 57.36, 56.62, 57.47, 56.93, 56.52, 56.02, 57.21, 57.72, 58]

// Figma 903:21286: fat-free mass on desktop, 57 kg in the usual range, a 14-day line over the usual-range band, and low 56 / average 57 / high 58.
export default function WearableClinicAnalyserFatFreeMass() {
  return <MetricPage title="Fat-free mass" value="57" unit="kg" values={DAYS} stats={["56", "57", "58"]} />
}
