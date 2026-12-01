import { PageTitle, TextLink } from "@workspace/ui/predict/app/app-page"
import { ButtonStack, PredictButton } from "@workspace/ui/predict/app/predict-button"

import { At, Lead, OnboardingPage } from "./parts"

export const title = "2e WhatsApp did not deliver"

// Figma 1012:2045: the WhatsApp code could not be delivered; send it by SMS, retry WhatsApp or change number.
export default function WhatsAppDidNotDeliver() {
  return (
    <OnboardingPage>
      <At top={200}>
        <PageTitle className="w-[346px]">The code did not arrive</PageTitle>
      </At>
      <At top={300}>
        <Lead>
          WhatsApp could not deliver it to
          <br />
          +91 98765 43210.
        </Lead>
      </At>
      <At top={380}>
        <ButtonStack className="gap-3">
          <PredictButton block>Send it by SMS</PredictButton>
          <PredictButton block variant="soft">
            Try WhatsApp again
          </PredictButton>
        </ButtonStack>
      </At>
      <At top={508}>
        <TextLink>Change number</TextLink>
      </At>
    </OnboardingPage>
  )
}
