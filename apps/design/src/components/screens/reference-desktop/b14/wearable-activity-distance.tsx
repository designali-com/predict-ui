import { MetricPage } from "./parts"

export const title = "Wearable: Activity / Distance"

const DAYS = [3.1, 9, 8.9, 4.7, 5.7, 7.2, 5.2, 4.5, 3, 4.6, 6.7, 8.1, 5.8, 5.8]

// Figma 903:19882: distance on desktop, 6.1 km in the usual range, a 14-day line over the usual-range band, and low 3.0 / average 5.8 / high 9.0.
export default function WearableActivityDistance() {
  return <MetricPage title="Distance" value="6.1" unit="km" values={DAYS} stats={["3.0", "5.8", "9.0"]} />
}
