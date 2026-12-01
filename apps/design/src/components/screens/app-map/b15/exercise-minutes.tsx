import { ReadingPage } from "../b10/parts"

export const title = "Exercise minutes"

// Figma 915:4734: exercise minutes, 34 min in the usual range, its 14-day
// line, Low 10, Average 30, High 60, and "Good to know".

export default function ExerciseMinutes() {
  return (
    <ReadingPage
      title="Exercise minutes"
      value="34"
      unit="min"
      ys={[66, 40.2, 85.3, 112, 44.8, 8, 56.8, 80.7, 24.6, 63.2, 62.3, 32.8, 24.6, 53.1]}
      low="10"
      average="30"
      high="60"
    />
  )
}
