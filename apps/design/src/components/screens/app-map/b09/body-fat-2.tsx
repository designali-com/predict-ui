import { MetricDetail } from "./parts"

export const title = "Body fat"

// Figma 915:7629: Body fat from the clinic analyser, 21 %, in your usual range. A line of the last 14 days, then Low 19, Average 21, High 23.

export default function BodyFat() {
  return (
    <MetricDetail
      title="Body fat"
      value="21"
      unit="%"
      days={[84.9, 109.4, 104.1, 14.1, 8, 55.2, 39.5, 45.6, 44.7, 112, 15, 93.6, 57.8, 79.7]}
      low="19"
      average="21"
      high="23"
    />
  )
}
