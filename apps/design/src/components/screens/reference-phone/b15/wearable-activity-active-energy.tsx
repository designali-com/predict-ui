import { MetricDetail } from "./parts"

export const title = "Wearable: Activity / Active energy"

// Figma 903:7899: Active energy detail. 420 kcal, in your usual range, the 14-day line, Low / Average / High and "Good to know".

export default function WearableActivityActiveEnergy() {
  return (
    <MetricDetail
      title="Active energy"
      value="420"
      unit="kcal"
      points={[13.3, 89.9, 8, 82.6, 12.2, 41.6, 89.9, 15.4, 60.5, 98.3, 96.2, 112, 38.5, 100.4]}
      low="250"
      average="410"
      high="640"
    />
  )
}
