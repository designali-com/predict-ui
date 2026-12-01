import { MetricDetailPage } from "./parts"

export const title = "Wearable: DXA (reserved) / DXA body fat (reserved)"

// Figma 903:9092: DXA body fat, reserved: no reading (--), a placeholder line, its 14-day line, Low / Average / High and "Good to know".
export default function WearableDxaBodyFatReserved() {
  return (
    <MetricDetailPage
      title="Body fat"
      value="--"
      unit="%"
      points={[69.3, 25.6, 41.4, 80.4, 13.6, 11.7, 34, 81.4, 112, 17.3, 48.9, 40.5, 36.8, 8]}
      low="--"
      average="--"
      high="--"
      reserved
    />
  )
}
