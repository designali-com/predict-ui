import { MetricPage } from "./parts"

export const title = "Wearable: Activity / Steps"

const VALUES = [6275, 11881, 11600, 4100, 5923, 9635, 9987, 9778, 5009, 4171, 9858, 12300, 7955, 4733]

// Figma 903:19817: steps on desktop, 8,420 steps in the usual range, a 14-day line and low 4,100 / average 7,900 / high 12,300.
export default function WearableActivitySteps() {
  return <MetricPage title="Steps" value="8,420" unit="steps" values={VALUES} stats={["4,100", "7,900", "12,300"]} />
}
