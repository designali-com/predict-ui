import { MetricDetail } from "./parts"

export const title = "Wearable: Activity / Estimated VO2 max"

// Figma 903:7969: Estimated VO2 max detail. 42 ml/kg/min, in your usual range, the 14-day line, Low / Average / High and "Good to know".

export default function WearableActivityEstimatedVo2Max() {
  return (
    <MetricDetail
      title="Estimated VO2 max"
      value="42"
      unit="ml/kg/min"
      points={[107.6, 43.6, 49.8, 34.7, 112, 29.3, 109.3, 99.6, 67.6, 8, 49.8, 75.6, 40.9, 31.1]}
      low="40"
      average="42"
      high="44"
    />
  )
}
