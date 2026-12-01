import { RingHome } from "./parts"

export const title = "Predict White / Home: learning (nights 1 to 14)"

// Figma 903:6084: Home while Predict learns your normal: the ring at 6 of 14
// nights, "Collecting", "Good to know", the dock on Home.
export default function PredictWhiteHomeLearningNights1To14() {
  return <RingHome lead="Learning your normal" score={6} label="of 14 nights" status="Collecting" />
}
