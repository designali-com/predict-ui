import { MetricPage } from "./parts"

export const title = "Wearable: Breathing and oxygen / Overnight SpO2"

const NIGHTS = [96.2, 93.2, 97.6, 97.2, 93, 95, 94, 94.3, 95.1, 98, 94, 98, 95.2, 96.4]

// Figma 903:18669: overnight SpO2 on desktop, 96 % in the usual range, a 14-night line and low 93 / average 96 / high 98.
export default function WearableBreathingAndOxygenOvernightSpo2() {
  return <MetricPage title="Overnight SpO2" value="96" unit="%" values={NIGHTS} stats={["93", "96", "98"]} />
}
