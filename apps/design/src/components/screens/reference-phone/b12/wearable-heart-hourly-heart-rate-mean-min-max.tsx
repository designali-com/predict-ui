import { ReadingPage } from "./parts"

export const title = "Wearable: Heart / Hourly heart rate (mean, min, max)"

// Figma 903:6927: Hourly heart rate, 72 bpm in your usual range, the last 14
// days as a line, then Low 54, Average 72, High 128.
export default function WearableHeartHourlyHeartRateMeanMinMax() {
  return (
    <ReadingPage
      title="Hourly heart rate"
      value="72"
      unit="bpm"
      points={[80.3, 112, 53.8, 52.1, 55.6, 53.8, 104.9, 46.8, 19.5, 17.7, 43.3, 8, 25.6, 27.4]}
      low="54"
      average="72"
      high="128"
    />
  )
}
