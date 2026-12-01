import { AllMetricsPage } from "./parts"

export const title = "All metrics, end"

// Figma 1038:3689: All metrics scrolled to its end: Activity, Blood pressure,
// Glucose, Weight and body, then "Add more", under a white scroll edge.
export default function AllMetricsEndScreen() {
  return <AllMetricsPage at="end" />
}
