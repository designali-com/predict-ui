import { StageTrack } from "@workspace/ui/predict/app/indicators"
import { TextLink } from "@workspace/ui/predict/app/app-page"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { TodayCardText, TodayCardTitle, TodayPage } from "./parts"

export const title = "5b You will be told"

// Figma 1011:2354: Today with the sample at the lab, the stage track and "Tell me when it’s ready".
export default function YouWillBeTold() {
  return (
    <TodayPage chipsTop={322} cardTop={444}>
      <TodayCardTitle>Your sample is at the lab</TodayCardTitle>
      <TodayCardText>Apollo Diagnostics. Collected Tue 10 Nov.</TodayCardText>
      <StageTrack stages={["Collected", "At the lab", "Report"]} current={1} />
      <p className="w-full text-base leading-[1.25] font-medium">Expected by Thu 12 Nov</p>
      <PredictButton variant="accent" size="md" className="w-[247px]">
        Tell me when it’s ready
      </PredictButton>
      <PredictButton variant="on-dark" size="md" className="w-[247px]">
        Add an older report
      </PredictButton>
      <TextLink className="text-sm text-white opacity-92 dark:text-white">Not my test</TextLink>
    </TodayPage>
  )
}
