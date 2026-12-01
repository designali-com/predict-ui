import { ReadingPage } from "./parts"

export const title = "Fat-free mass"

// Figma 915:7060: Fat-free mass from the home scale, 57 kg, in your usual
// range. The 14-day line rising to the latest, then Low 56, Average 57, High 58.

export default function FatFreeMass() {
  return (
    <ReadingPage
      title="Fat-free mass"
      value="57"
      unit="kg"
      ys={[49.2, 112, 95, 47.4, 25, 41.2, 79.7, 35.8, 63.6, 85.1, 111.1, 49.2, 22.3, 8]}
      low="56"
      average="57"
      high="58"
    />
  )
}
