import { MetricDetailPage } from "./parts"

export const title = "Wearable: DXA (reserved) / DXA fat mass (reserved)"

// Figma 903:9127: DXA fat mass, reserved: no reading (--), a placeholder line, its 14-day line, Low / Average / High and "Good to know".
export default function WearableDxaFatMassReserved() {
  return (
    <MetricDetailPage
      title="Fat mass"
      value="--"
      unit="kg"
      points={[9.8, 11.5, 112, 57.4, 12.4, 8, 62.6, 39.7, 78.5, 108.5, 68.8, 44.1, 26.5, 75]}
      low="--"
      average="--"
      high="--"
      reserved
    />
  )
}
