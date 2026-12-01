import { MetricDetailPage } from "./parts"

export const title = "Wearable: Home scale / Fat-free mass"

// Figma 903:8442: fat-free mass at 57 kg in the usual range, its 14-day line, Low / Average / High and "Good to know".
export default function WearableHomeScaleFatFreeMass() {
  return (
    <MetricDetailPage
      title="Fat-free mass"
      value="57"
      unit="kg"
      points={[49.2, 112, 95, 47.4, 25, 41.2, 79.7, 35.8, 63.6, 85.1, 111.1, 49.2, 22.3, 8]}
      low="56"
      average="57"
      high="58"
    />
  )
}
