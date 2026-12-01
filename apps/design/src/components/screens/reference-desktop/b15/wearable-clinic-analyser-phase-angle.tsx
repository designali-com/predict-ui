import { MetricPage } from "./parts"

export const title = "Wearable: Clinic analyser / Phase angle"

const DAYS = [6.1, 6.4, 6.4, 6.4, 7, 6.1, 6.1, 6.1, 6, 6.8, 6.6, 5.8, 5.8, 5.8]

// Figma 903:21481: phase angle on desktop, 6.4 deg in the usual range, a 14-day line and low 5.8 / average 6.4 / high 7.0.
export default function WearableClinicAnalyserPhaseAngle() {
  return <MetricPage title="Phase angle" value="6.4" unit="deg" values={DAYS} stats={["5.8", "6.4", "7.0"]} />
}
