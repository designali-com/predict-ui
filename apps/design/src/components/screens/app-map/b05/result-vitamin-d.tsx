import { GoodToKnow } from "../b01/parts"
import { MetricCard, StatTiles, WhitePage } from "./parts"

export const title = "Result: Vitamin D"

// Figma 915:3855: one result, Vitamin D at 31 ng/mL, within range. The 14-day
// line, the Low 20 / High 50 / Last Jan tiles, and Good to know.
export default function ResultVitaminD() {
  return (
    <WhitePage title="Vitamin D">
      <MetricCard
        value="31"
        unit="ng/mL"
        status="Within range"
        points={[14.6, 87.9, 52.9, 112, 8, 56.2, 107.6, 61.6, 73.7, 75.9, 45.2, 101.1, 16.8, 97.8]}
        chartLabel="Vitamin D over the last 14 days, latest 31 ng/mL"
      />
      <StatTiles
        stats={[
          { label: "Low", value: "20" },
          { label: "High", value: "50" },
          { label: "Last", value: "Jan" },
        ]}
      />
      <GoodToKnow>Placeholder values for design review.</GoodToKnow>
    </WhitePage>
  )
}
