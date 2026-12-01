import { MetricDetail } from "./parts"

export const title = "Overnight RMSSD"

// Figma 915:2373: Overnight RMSSD, 52 ms, in your usual range. A line of the
// last 14 days, then Low 40, Average 52, High 64.
export default function OvernightRmssd() {
  return (
    <MetricDetail
      title="Overnight RMSSD"
      value="52"
      points={[
        [7, 87], [32, 27], [54, 108], [77, 17], [100, 25], [123, 22], [146, 74],
        [169, 11], [191, 3], [214, 70], [237, 33], [260, 9], [283, 39], [306, 5],
      ]}
      low="40"
      average="52"
      high="64"
    />
  )
}
