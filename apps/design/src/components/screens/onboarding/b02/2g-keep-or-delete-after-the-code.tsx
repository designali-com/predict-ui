import { PageTitle, TextLink } from "@workspace/ui/predict/app/app-page"
import { ButtonStack, PredictButton } from "@workspace/ui/predict/app/predict-button"

import { At, Lead, Note, OnboardingPage } from "./parts"

export const title = "2g Keep or delete, after the code"

// Figma 1015:7336: signing in to an account that is due for deletion; keep it, let it delete, or delete now.
export default function KeepOrDelete() {
  return (
    <OnboardingPage>
      <At top={187}>
        <PageTitle className="w-[346px]">Your account deletes on 25 Dec</PageTitle>
      </At>
      <At top={287}>
        <Lead>Keep your account and family sharing and device sync resume as they were.</Lead>
      </At>
      <At top={339}>
        <Note>Let it delete and nothing changes today. You can sign in again before 25 Dec.</Note>
      </At>
      <At top={405}>
        <ButtonStack className="gap-3">
          <PredictButton block>Keep my account</PredictButton>
          <PredictButton block variant="soft">
            Let it delete
          </PredictButton>
        </ButtonStack>
      </At>
      <At top={533}>
        <TextLink>Delete now instead</TextLink>
      </At>
    </OnboardingPage>
  )
}
