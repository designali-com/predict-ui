import { MetricDetailPage } from "./parts"

export const title = "Wearable: Sleep / Sleep efficiency"

// Figma 903:7716: 91% sleep efficiency in the usual range, its 14-day line, Low / Average / High and "Good to know".
export default function WearableSleepSleepEfficiency() {
  return (
    <MetricDetailPage
      title="Sleep efficiency"
      value="91"
      unit="%"
      points={[45, 88, 12, 38, 20, 4, 88, 89, 36, 50, 79, 34, 108, 27]}
      low="85"
      average="90"
      high="95"
    />
  )
}
