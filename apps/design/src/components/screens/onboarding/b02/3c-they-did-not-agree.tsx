import { PageTitle } from "@workspace/ui/predict/app/app-page"
import { ButtonStack, PredictButton } from "@workspace/ui/predict/app/predict-button"

import { At, Lead, Note, OnboardingPage } from "./parts"

export const title = "3c They did not agree"

// Figma 1012:2126: the parent or guardian declined; ask someone else or stop for now.
export default function TheyDidNotAgree() {
  return (
    <OnboardingPage>
      <At top={187}>
        <PageTitle className="w-[346px]">They did not agree</PageTitle>
      </At>
      <At top={243}>
        <Lead>The number ending 789 said no, or is not your parent or guardian.</Lead>
      </At>
      <At top={295}>
        <Note>Nothing was shared.</Note>
      </At>
      <At top={430}>
        <ButtonStack className="gap-3">
          <PredictButton block>Ask someone else</PredictButton>
          <PredictButton block variant="soft">
            Not now
          </PredictButton>
        </ButtonStack>
      </At>
    </OnboardingPage>
  )
}
