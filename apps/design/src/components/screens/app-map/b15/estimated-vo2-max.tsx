import { ReadingPage } from "../b10/parts"

export const title = "Estimated VO2 max"

// Figma 915:4774: estimated VO2 max, 42 ml/kg/min in the usual range, its
// 14-day line, Low 40, Average 42, High 44, and "Good to know".

export default function EstimatedVo2Max() {
  return (
    <ReadingPage
      title="Estimated VO2 max"
      value="42"
      unit="ml/kg/min"
      ys={[107.6, 43.6, 49.8, 34.7, 112, 29.3, 109.3, 99.6, 67.6, 8, 49.8, 75.6, 40.9, 31.1]}
      low="40"
      average="42"
      high="44"
    />
  )
}
