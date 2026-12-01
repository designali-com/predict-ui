import { MetricPage } from "./parts"

export const title = "Wearable: Breathing and oxygen / Respiratory rate"

const DAYS = [14.3, 12, 15.4, 15.4, 15.3, 16.8, 14.5, 14.8, 14.3, 12.7, 12, 16.4, 13.6, 14.2]

// Figma 903:18604: respiratory rate on desktop, 14 /min in the usual range, a 14-day line and low 12 / average 14 / high 16.
export default function WearableBreathingAndOxygenRespiratoryRate() {
  return <MetricPage title="Respiratory rate" value="14" unit="/min" values={DAYS} stats={["12", "14", "16"]} />
}
