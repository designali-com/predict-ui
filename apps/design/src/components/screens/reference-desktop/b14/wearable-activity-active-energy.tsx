import { MetricPage } from "./parts"

export const title = "Wearable: Activity / Active energy"

const DAYS = [620, 333, 640, 360, 624, 514, 333, 612, 443, 301, 309, 250, 526, 293]

// Figma 903:19947: active energy on desktop, 420 kcal in the usual range, a 14-day line over the usual-range band, and low 250 / average 410 / high 640.
export default function WearableActivityActiveEnergy() {
  return <MetricPage title="Active energy" value="420" unit="kcal" values={DAYS} stats={["250", "410", "640"]} />
}
