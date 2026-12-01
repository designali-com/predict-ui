import { StageTrack } from "@workspace/ui/predict/app/indicators"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { TodayCardText, TodayCardTitle, TodayPage } from "./parts"

export const title = "5c Later than expected"

// Figma 1011:2481: Today when the lab report is overdue, still at the lab, with "Ask the clinic".
export default function LaterThanExpected() {
  return (
    <TodayPage chipsTop={352} cardTop={468}>
      <TodayCardTitle>Later than expected</TodayCardTitle>
      <TodayCardText>
        Apollo Diagnostics has not sent your report yet. It was expected by Thu 12 Nov. There is nothing you
        need to do.
      </TodayCardText>
      <StageTrack stages={["Collected", "At the lab", "Report"]} current={1} />
      <PredictButton variant="accent" size="md" className="w-[247px]">
        Ask the clinic
      </PredictButton>
      <PredictButton variant="on-dark" size="md" className="w-[247px]">
        Add an older report
      </PredictButton>
    </TodayPage>
  )
}
