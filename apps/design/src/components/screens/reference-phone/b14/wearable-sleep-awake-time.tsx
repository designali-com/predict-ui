import { MetricDetailPage } from "./parts"

export const title = "Wearable: Sleep / Awake time"

// Figma 903:7681: 20 min awake in the usual range, its 14-day line, Low / Average / High and "Good to know".
export default function WearableSleepAwakeTime() {
  return (
    <MetricDetailPage
      title="Awake time"
      value="20"
      unit="min"
      points={[14, 48, 6, 75, 64, 55, 66, 108, 4, 40, 104, 68, 30, 75]}
      low="10"
      average="22"
      high="40"
    />
  )
}
