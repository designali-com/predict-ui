import { ReservedMetricPage } from "./parts"

export const title = "Wearable: DXA (reserved) / DXA lean mass (reserved)"

const PLACEHOLDER_LINE = [20, 24, 20.5, 28.5, 20.3, 27, 20.8, 27.5, 20.7, 24.2, 19, 30.5, 29.8, 29.5]

// Figma 903:22340: reserved DXA lean mass: "--" kg, a "Reserved" chip, a placeholder 14-day line and empty low / average / high.
export default function WearableDxaReservedDxaLeanMassReserved() {
  return <ReservedMetricPage title="Lean mass" unit="kg" values={PLACEHOLDER_LINE} />
}
