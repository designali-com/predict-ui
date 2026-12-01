import { MetricPage } from "./parts"

export const title = "Wearable: Sleep / Deep sleep"

// Figma 903:7576: Deep sleep, 1.4 h, in your usual range. A line of the last 14 nights, then Low 1.0, Average 1.3, High 1.7.

const POINTS = [111, 112, 45.2, 68.1, 100.6, 109.1, 9.9, 98.6, 32.8, 23.3, 105.3, 8, 63.3, 111]

export default function WearableSleepDeepSleep() {
  return (
    <MetricPage
      title="Deep sleep"
      value="1.4"
      unit="h"
      points={POINTS}
      chartLabel="Deep sleep over the last 14 nights, ending at last night."
      low="1.0"
      average="1.3"
      high="1.7"
    />
  )
}
