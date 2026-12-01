import { MetricDetail } from "./parts"

export const title = "Wearable: Activity / Distance"

// Figma 903:7864: Distance detail. 6.1 km, in your usual range, the 14-day line, Low / Average / High and "Good to know".

export default function WearableActivityDistance() {
  return (
    <MetricDetail
      title="Distance"
      value="6.1"
      unit="km"
      points={[111.1, 8, 9.8, 82.2, 65, 39.7, 73.1, 85.8, 112, 84.9, 48.7, 24.3, 63.2, 63.2]}
      low="3.0"
      average="5.8"
      high="9.0"
    />
  )
}
