import { ReservedMetricPage } from "./parts"

export const title = "Wearable: DXA (reserved) / DXA body fat (reserved)"

const PLACEHOLDER_LINE = [21, 27, 25, 20, 29, 29.2, 26.5, 21.5, 18, 28.5, 25, 26, 26.3, 30.5]

// Figma 903:22210: reserved DXA body fat: "--" %, a "Reserved" chip, a placeholder 14-day line and empty low / average / high.
export default function WearableDxaReservedDxaBodyFatReserved() {
  return <ReservedMetricPage title="Body fat" unit="%" values={PLACEHOLDER_LINE} />
}
