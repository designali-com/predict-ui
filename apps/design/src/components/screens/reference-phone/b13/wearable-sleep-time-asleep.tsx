import { MetricPage } from "./parts"

export const title = "Wearable: Sleep / Time asleep"

// Figma 903:7507: Time asleep, 7.2 h, in your usual range. A line of the last 14 nights, then Low 6.1, Average 7.0, High 7.8.

const POINTS = [72.1, 112, 44.8, 14.3, 92, 42.7, 109.9, 58.4, 77.3, 88.9, 26.9, 13.3, 8, 97.3]

export default function WearableSleepTimeAsleep() {
  return (
    <MetricPage
      title="Time asleep"
      value="7.2"
      unit="h"
      points={POINTS}
      chartLabel="Time asleep over the last 14 nights, ending at last night."
      low="6.1"
      average="7.0"
      high="7.8"
    />
  )
}
