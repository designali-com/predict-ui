import { MetricDetailPage } from "./parts"

export const title = "Wearable: DXA (reserved) / DXA lean mass (reserved)"

// Figma 903:9162: DXA lean mass, reserved: no reading (--), a placeholder line, its 14-day line, Low / Average / High and "Good to know".
export default function WearableDxaLeanMassReserved() {
  return (
    <MetricDetailPage
      title="Lean mass"
      value="--"
      unit="kg"
      points={[97.3, 64.3, 102.5, 20.1, 104.2, 34.9, 95.5, 27.9, 97.3, 61.7, 112, 8, 18.4, 21.9]}
      low="--"
      average="--"
      high="--"
      reserved
    />
  )
}
