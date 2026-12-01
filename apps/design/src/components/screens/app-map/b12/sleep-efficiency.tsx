import { GoodToKnow } from "../b01/parts"
import { MetricCard, StatTiles, WhitePage } from "../b05/parts"

export const title = "Sleep efficiency"

// Figma 915:4235: Sleep efficiency, 91 %, in your usual range. The last 14
// nights as a line, then Low 85, Average 90, High 95 and Good to know.
export default function SleepEfficiency() {
  return (
    <WhitePage title="Sleep efficiency">
      <MetricCard
        value="91"
        unit="%"
        status="In your usual range"
        points={[49.2, 93.5, 16.2, 43, 25.5, 8, 92.4, 93.5, 39.9, 54.3, 83.2, 38.9, 112, 31.7]}
        chartLabel="Sleep efficiency over the last 14 nights, latest 91 percent"
      />
      <StatTiles
        stats={[
          { label: "Low", value: "85" },
          { label: "Average", value: "90" },
          { label: "High", value: "95" },
        ]}
      />
      <GoodToKnow>Placeholder values for design review. Not clinically reviewed.</GoodToKnow>
    </WhitePage>
  )
}
