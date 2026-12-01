import { MetricPage } from "./parts"

export const title = "Wearable: Activity / Estimated VO2 max"

const DAYS = [40.17, 42.63, 42.39, 42.97, 40, 43.18, 40.1, 40.48, 41.71, 44, 42.39, 41.4, 42.73, 43.11]

// Figma 903:20077: estimated VO2 max on desktop, 42 ml/kg/min in the usual range, a 14-day line over the usual-range band, and low 40 / average 42 / high 44.
export default function WearableActivityEstimatedVo2Max() {
  return <MetricPage title="Estimated VO2 max" value="42" unit="ml/kg/min" values={DAYS} stats={["40", "42", "44"]} />
}
