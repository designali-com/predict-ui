import { MetricDetailPage } from "./parts"

export const title = "Wearable: Home scale / Body water"

// Figma 903:8477: body water at 55 % in the usual range, its 14-day line, Low / Average / High and "Good to know".
export default function WearableHomeScaleBodyWater() {
  return (
    <MetricDetailPage
      title="Body water"
      value="55"
      unit="%"
      points={[112, 19.8, 69.5, 12.5, 101.1, 14.3, 8, 101.1, 75.8, 71.3, 46, 74, 46.9, 102.1]}
      low="53"
      average="55"
      high="57"
    />
  )
}
