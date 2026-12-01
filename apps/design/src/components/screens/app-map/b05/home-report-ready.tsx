import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow } from "../b01/parts"
import { ScoreCard, WhitePage } from "./parts"

export const title = "Home: report ready"

// Figma 915:5350: the white Home once the report is in. "Your report is
// ready", the Form ring at 76 marked Report ready, Good to know, View report,
// and the five-tab dock.
export default function HomeReportReady() {
  return (
    <WhitePage title="Home" lead="Your report is ready" back={false} dock>
      <ScoreCard status="Report ready" />
      <GoodToKnow>Placeholder values for design review.</GoodToKnow>
      <PredictButton block>View report</PredictButton>
    </WhitePage>
  )
}
