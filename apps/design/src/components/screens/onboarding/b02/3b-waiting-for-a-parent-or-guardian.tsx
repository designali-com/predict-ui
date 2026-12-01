import { PageTitle } from "@workspace/ui/predict/app/app-page"
import { ButtonStack, PredictButton } from "@workspace/ui/predict/app/predict-button"

import { At, Lead, Note, OnboardingPage } from "./parts"

export const title = "3b Waiting for a parent or guardian"

// Figma 1012:2106: a guardian's consent request is pending; send it again or cancel it.
export default function WaitingForGuardian() {
  return (
    <OnboardingPage>
      <At top={187}>
        <PageTitle className="w-[346px]">Waiting for a parent or guardian</PageTitle>
      </At>
      <At top={287}>
        <Lead>We asked the number ending 789. The request ends on 18 Nov.</Lead>
      </At>
      <At top={339}>
        <Note>You can close Predict. Nothing is shared until both steps are done.</Note>
      </At>
      <At top={430}>
        <ButtonStack className="gap-3">
          <PredictButton block>Send it again</PredictButton>
          <PredictButton block variant="soft">
            Cancel request
          </PredictButton>
        </ButtonStack>
      </At>
    </OnboardingPage>
  )
}
