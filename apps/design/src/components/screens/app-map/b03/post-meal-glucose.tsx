import { GlucoseDetail } from "./parts"

export const title = "Post-meal glucose"

// Figma 915:6812: 1 hour after meal, 128 mg/dL in the usual range, the last 14
// readings as a line, and the low, average and high.
export default function PostMealGlucose() {
  return (
    <GlucoseDetail
      title="1 hour after meal"
      value="128"
      path="M8 45.3L30.9 112L53.8 72.9L76.8 9.8L99.7 97.8H122.6L145.5 41.8L168.5 33.8L191.4 88.9L214.3 11.6L237.2 112L260.2 74.7L283.1 75.6L306 8"
      last={[306, 8]}
      low="105"
      average="125"
      high="150"
    />
  )
}
