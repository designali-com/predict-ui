import { MetricDetailPage } from "./parts"

export const title = "Wearable: Home scale / Body fat"

// Figma 903:8407: body fat at 21 % in the usual range, its 14-day line, Low / Average / High and "Good to know".
export default function WearableHomeScaleBodyFat() {
  return (
    <MetricDetailPage
      title="Body fat"
      value="21"
      unit="%"
      points={[84.9, 109.4, 104.1, 14.1, 8, 55.2, 39.5, 45.6, 44.7, 112, 15, 93.6, 57.8, 79.7]}
      low="19"
      average="21"
      high="23"
    />
  )
}
