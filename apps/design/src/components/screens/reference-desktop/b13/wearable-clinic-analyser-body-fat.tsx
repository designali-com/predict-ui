import { MetricPage } from "./parts"

export const title = "Wearable: Clinic analyser / Body fat"

const VALUES = [20.04, 19.1, 19.3, 22.77, 23, 21.18, 21.79, 21.55, 21.59, 19, 22.73, 19.71, 21.08, 20.24]

// Figma 903:21156: body fat from the clinic analyser on desktop, 21 % in the usual range, a 14-day line and low 19 / average 21 / high 23.
export default function WearableClinicAnalyserBodyFat() {
  return <MetricPage title="Body fat" value="21" unit="%" values={VALUES} stats={["19", "21", "23"]} />
}
