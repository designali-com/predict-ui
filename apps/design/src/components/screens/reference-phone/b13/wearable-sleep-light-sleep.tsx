import { MetricPage } from "./parts"

export const title = "Wearable: Sleep / Light sleep"

// Figma 903:7646: Light sleep, 3.7 h, in your usual range. A line of the last 14 nights, then Low 3.0, Average 3.6, High 4.4.

const POINTS = [26.5, 30, 96.1, 12.4, 9.8, 96.1, 108.5, 19.5, 8, 112, 21.2, 30, 57.4, 35.3]

export default function WearableSleepLightSleep() {
  return (
    <MetricPage
      title="Light sleep"
      value="3.7"
      unit="h"
      points={POINTS}
      chartLabel="Light sleep over the last 14 nights, ending at last night."
      low="3.0"
      average="3.6"
      high="4.4"
    />
  )
}
