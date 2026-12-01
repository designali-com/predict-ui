import { MetricPage } from "./parts"

export const title = "Wearable: Home scale / Fat-free mass"

const DAYS = [57.2, 56, 56.3, 57.2, 57.7, 57.4, 56.6, 57.5, 56.9, 56.5, 56, 57.2, 57.7, 58]

// Figma 903:20942: fat-free mass on desktop, 57 kg in the usual range, a 14-day line and low 56 / average 57 / high 58.
export default function WearableHomeScaleFatFreeMass() {
  return <MetricPage title="Fat-free mass" value="57" unit="kg" values={DAYS} stats={["56", "57", "58"]} />
}
