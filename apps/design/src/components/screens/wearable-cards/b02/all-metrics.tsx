import { AllMetricsPage } from "./parts"

export const title = "All metrics"

// Figma 1038:3251: All metrics from the top: the latest reading of every
// measure, in groups (Heart, HRV, Sleep, Breathing and oxygen, Temperature…),
// over the dock.
export default function AllMetricsScreen() {
  return <AllMetricsPage at="top" />
}
