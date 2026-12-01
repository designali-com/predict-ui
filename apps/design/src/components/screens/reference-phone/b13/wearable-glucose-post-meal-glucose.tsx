import { MetricPage } from "./parts"

export const title = "Wearable: Glucose / Post-meal glucose"

// Figma 903:8265: 1 hour after meal, 128 mg/dL, in your usual range. A line of the last 14 days, then Low 105, Average 125, High 150.

const POINTS = [45.3, 112, 72.9, 9.8, 97.8, 97.8, 41.8, 33.8, 88.9, 11.6, 112, 74.7, 75.6, 8]

export default function WearableGlucosePostMealGlucose() {
  return (
    <MetricPage
      title="1 hour after meal"
      value="128"
      unit="mg/dL"
      points={POINTS}
      chartLabel="Glucose one hour after meals over the last 14 days, ending at the latest reading."
      low="105"
      average="125"
      high="150"
    />
  )
}
