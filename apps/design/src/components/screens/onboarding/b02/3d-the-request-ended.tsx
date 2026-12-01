import { PageTitle } from "@workspace/ui/predict/app/app-page"
import { ButtonStack, PredictButton } from "@workspace/ui/predict/app/predict-button"

import { At, Lead, OnboardingPage } from "./parts"

export const title = "3d The request ended"

// Figma 1012:2146: the guardian request expired without an answer; ask again or ask someone else.
export default function TheRequestEnded() {
  return (
    <OnboardingPage>
      <At top={187}>
        <PageTitle className="w-[346px]">No answer yet</PageTitle>
      </At>
      <At top={243}>
        <Lead>The request ended on 18 Nov. Nothing was shared.</Lead>
      </At>
      <At top={390}>
        <ButtonStack className="gap-3">
          <PredictButton block>Ask again</PredictButton>
          <PredictButton block variant="soft">
            Ask someone else
          </PredictButton>
        </ButtonStack>
      </At>
    </OnboardingPage>
  )
}
