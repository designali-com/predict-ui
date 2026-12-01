import { GoodToKnow } from "../b01/parts"
import { MetricCard, StatTiles, WhitePage } from "../b05/parts"

export const title = "Time asleep"

// Figma 915:3996: Time asleep, 7.2 h, in your usual range. The last 14 nights
// as a line, then Low 6.1, Average 7.0, High 7.8 and Good to know.
export default function TimeAsleep() {
  return (
    <WhitePage title="Time asleep">
      <MetricCard
        value="7.2"
        unit="h"
        status="In your usual range"
        points={[72.1, 112, 44.8, 14.3, 92, 42.7, 109.9, 58.4, 77.3, 88.9, 26.9, 13.3, 8, 97.3]}
        chartLabel="Time asleep over the last 14 nights, latest 7.2 hours"
      />
      <StatTiles
        stats={[
          { label: "Low", value: "6.1" },
          { label: "Average", value: "7.0" },
          { label: "High", value: "7.8" },
        ]}
      />
      <GoodToKnow>Placeholder values for design review. Not clinically reviewed.</GoodToKnow>
    </WhitePage>
  )
}
