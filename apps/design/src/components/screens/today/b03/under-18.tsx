import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { BodyCard, BodyCardText, BriefHeader, TodayPage } from "./parts"

export const title = "Under 18"

// Figma 1207:6911: Today for someone under 18: no daily score, and the brief
// leads with lunch ("Log my usual lunch") instead of a supplement trial.

export default function Under18() {
  return (
    <TodayPage today="soft" chips={{ muscle: [220, 342], twin: [26, 432] }}>
      <BodyCard className="top-[527px]">
        <BriefHeader />
        <p className="w-full text-[22px] leading-[1.25] font-medium">Lunch</p>
        <BodyCardText className="opacity-100">Your usual: dal, rice, curd. About 24 g protein.</BodyCardText>
        <PredictButton variant="accent" size="md" block>
          Log my usual lunch
        </PredictButton>
        <p className="w-full text-[13px] leading-[1.25]">Last night: 7 h 40 m, 40 min under your usual.</p>
      </BodyCard>
    </TodayPage>
  )
}
