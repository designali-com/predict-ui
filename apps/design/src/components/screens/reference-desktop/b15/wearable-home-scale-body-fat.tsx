import { MetricPage } from "./parts"

export const title = "Wearable: Home scale / Body fat"

const DAYS = [20, 19.1, 19.3, 22.8, 23, 21.2, 21.8, 21.6, 21.6, 19, 22.7, 19.7, 21.1, 20.2]

// Figma 903:20877: body fat on desktop, 21 % in the usual range, a 14-day line and low 19 / average 21 / high 23.
export default function WearableHomeScaleBodyFat() {
  return <MetricPage title="Body fat" value="21" unit="%" values={DAYS} stats={["19", "21", "23"]} />
}
