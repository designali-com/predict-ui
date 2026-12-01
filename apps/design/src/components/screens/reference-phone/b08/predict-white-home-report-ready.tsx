import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, ScoreCard, WhitePage } from "./parts"

export const title = "Predict White / Home: report ready"

// Figma 903:5949: the white Home once the report is in. "Your report is
// ready", the Form ring at 76 marked Report ready, Good to know, View report,
// and the five-tab dock with Home selected.
export default function PredictWhiteHomeReportReady() {
  return (
    <WhitePage title="Home" lead="Your report is ready" back={false} dock="home">
      <ScoreCard status="Report ready" />
      <GoodToKnow>Placeholder values for design review.</GoodToKnow>
      <PredictButton block>View report</PredictButton>
    </WhitePage>
  )
}
