import { MetricPage } from "./parts"

export const title = "Wearable: Home scale / Body water"

const DAYS = [53, 56.6, 54.6, 56.8, 53.4, 56.8, 57, 53.4, 54.4, 54.6, 55.5, 54.5, 55.5, 53.4]

// Figma 903:21007: body water on desktop, 55 % in the usual range, a 14-day line and low 53 / average 55 / high 57.
export default function WearableHomeScaleBodyWater() {
  return <MetricPage title="Body water" value="55" unit="%" values={DAYS} stats={["53", "55", "57"]} />
}
