import { GlucoseDetail } from "./parts"

export const title = "Fasting glucose"

// Figma 915:6772: Fasting glucose, 92 mg/dL in the usual range, the last 14
// readings as a line, and the low, average and high.
export default function FastingGlucose() {
  return (
    <GlucoseDetail
      title="Fasting glucose"
      value="92"
      path="M8 8L30.9 54.4L53.8 88.8L76.8 50.4L99.7 12L122.6 103.9H145.5L168.5 112L191.4 84.7L214.3 103.9L237.2 97.9L260.2 12L283.1 16.1L306 89.8"
      last={[306, 89.8]}
      low="84"
      average="91"
      high="99"
    />
  )
}
