import { MetricPage } from "./parts"

export const title = "Wearable: Breathing and oxygen / Spot SpO2"

const CHECKS = [95.6, 97, 99, 95, 96, 97.6, 97, 99, 96.2, 97.5, 97.2, 95.5, 95.8, 98]

// Figma 903:18734: spot SpO2 on desktop, 97 % in the usual range, a 14-day line and low 95 / average 97 / high 99.
export default function WearableBreathingAndOxygenSpotSpo2() {
  return <MetricPage title="Spot SpO2" value="97" unit="%" values={CHECKS} stats={["95", "97", "99"]} />
}
