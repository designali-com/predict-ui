import { MetricPage } from "./parts"

export const title = "Wearable: Sleep / REM sleep"

// Figma 903:7611: REM sleep, 1.8 h, in your usual range. A line of the last 14 nights, then Low 1.3, Average 1.7, High 2.1.

const POINTS = [83.6, 75.1, 57.2, 108.2, 8, 32.6, 98.8, 112, 16.5, 71.3, 10.8, 24.1, 59.1, 55.3]

export default function WearableSleepRemSleep() {
  return (
    <MetricPage
      title="REM sleep"
      value="1.8"
      unit="h"
      points={POINTS}
      chartLabel="REM sleep over the last 14 nights, ending at last night."
      low="1.3"
      average="1.7"
      high="2.1"
    />
  )
}
