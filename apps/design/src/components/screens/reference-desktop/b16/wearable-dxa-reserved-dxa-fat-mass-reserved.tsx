import { ReservedMetricPage } from "./parts"

export const title = "Wearable: DXA (reserved) / DXA fat mass (reserved)"

const PLACEHOLDER_LINE = [30, 29.8, 18, 23.5, 30, 30.5, 24, 26.5, 22, 18.5, 23, 26, 28, 22.5]

// Figma 903:22275: reserved DXA fat mass: "--" kg, a "Reserved" chip, a placeholder 14-day line and empty low / average / high.
export default function WearableDxaReservedDxaFatMassReserved() {
  return <ReservedMetricPage title="Fat mass" unit="kg" values={PLACEHOLDER_LINE} />
}
