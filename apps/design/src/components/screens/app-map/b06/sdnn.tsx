import { MetricDetail } from "./parts"

export const title = "SDNN"

// Figma 915:2333: SDNN, 48 ms, in your usual range. A line of the last 14
// days, then Low 38, Average 48, High 58.
export default function Sdnn() {
  return (
    <MetricDetail
      title="SDNN"
      value="48"
      points={[
        [7, 47], [32, 20], [54, 108], [77, 11], [100, 31], [123, 31], [146, 97],
        [169, 71], [191, 100], [214, 3], [237, 59], [260, 42], [283, 34], [306, 42],
      ]}
      low="38"
      average="48"
      high="58"
    />
  )
}
