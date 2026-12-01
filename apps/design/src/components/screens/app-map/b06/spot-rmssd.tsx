import { MetricDetail } from "./parts"

export const title = "Spot RMSSD"

// Figma 915:2413: Spot RMSSD, 44 ms, in your usual range. A line of the last
// 14 days, then Low 32, Average 44, High 60.
export default function SpotRmssd() {
  return (
    <MetricDetail
      title="Spot RMSSD"
      value="44"
      points={[
        [7, 75], [32, 4], [54, 108], [77, 20], [100, 77], [123, 48], [146, 108],
        [169, 91], [191, 89], [214, 81], [237, 75], [260, 45], [283, 4], [306, 95],
      ]}
      low="32"
      average="44"
      high="60"
    />
  )
}
