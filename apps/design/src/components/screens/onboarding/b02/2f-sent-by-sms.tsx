import { PageTitle, TextLink } from "@workspace/ui/predict/app/app-page"
import { CodeInput } from "@workspace/ui/predict/app/app-field"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { At, Lead, Note, OnboardingPage } from "./parts"

export const title = "2f Sent by SMS"

// Figma 1012:2077: entering the code sent by SMS, three digits typed, resend counting down.
export default function SentBySms() {
  return (
    <OnboardingPage>
      <At top={200}>
        <PageTitle className="w-[346px]">Enter the code</PageTitle>
      </At>
      <At top={256}>
        <Lead className="w-[346px]">Sent by SMS to +91 98765 43210.</Lead>
      </At>
      <At top={320}>
        <CodeInput aria-label="Code" defaultValue="482" highlight={3} />
      </At>
      <At top={386}>
        <Note className="w-[290px]">We check it as soon as you enter the sixth digit.</Note>
      </At>
      <At top={456}>
        <PredictButton block variant="soft" disabled className="w-[290px]">
          Send a new code in 0:24
        </PredictButton>
      </At>
      <At top={524}>
        <TextLink>Send it on WhatsApp instead</TextLink>
      </At>
      <At top={562}>
        <TextLink>Change number</TextLink>
      </At>
    </OnboardingPage>
  )
}
