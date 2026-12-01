import { MetricDetailPage } from "./parts"

export const title = "Wearable: Activity / Steps"

// Figma 903:7829: 8,420 steps in the usual range, its 14-day line, Low / Average / High and "Good to know".
export default function WearableActivitySteps() {
  return (
    <MetricDetailPage
      title="Steps"
      value="8,420"
      unit="steps"
      points={[81, 9, 13, 107, 85, 37, 32, 35, 95, 106, 34, 3, 58, 99]}
      low="4,100"
      average="7,900"
      high="12,300"
    />
  )
}
