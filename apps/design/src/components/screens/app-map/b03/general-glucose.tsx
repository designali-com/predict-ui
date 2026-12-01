import { GlucoseDetail } from "./parts"

export const title = "General glucose"

// Figma 915:6663: General glucose, 96 mg/dL in the usual range, the last 14
// readings as a line, and the low, average and high.
export default function GeneralGlucose() {
  return (
    <GlucoseDetail
      title="General glucose"
      value="96"
      path="M8 84.8L30.9 64.4L53.8 55.6L76.8 27.4L99.7 112L122.6 89.6L145.5 8L168.5 79.9L191.4 25.5L214.3 17.7L237.2 38.1L260.2 39.1L283.1 26.5L306 105.2"
      last={[306, 105.2]}
      low="82"
      average="96"
      high="118"
    />
  )
}
