import { PageTitle, TextLink } from "@workspace/ui/predict/app/app-page"
import {
  AppField,
  AppFieldDescription,
  AppFieldLabel,
  AppInput,
} from "@workspace/ui/predict/app/app-field"
import { AppleIcon } from "@workspace/ui/predict/app/icons"
import { ButtonStack, PredictButton } from "@workspace/ui/predict/app/predict-button"

import { At, IosKeyboard, OnboardingPage } from "./parts"

export const title = "1b Typing the number"

// Figma 1012:1991: sign-in with the mobile number field focused and the keyboard up.
export default function TypingTheNumber() {
  return (
    <OnboardingPage back={false} markTop={58}>
      <At top={146}>
        <PageTitle className="w-[330px]">Your blood report, explained</PageTitle>
      </At>
      <At top={256} className="w-[290px] text-start">
        <AppField>
          <AppFieldLabel>Mobile number</AppFieldLabel>
          <AppInput
            type="tel"
            inputMode="tel"
            defaultValue="+91 98765 43210"
            className="border-[1.5px] border-brand dark:border-primary"
          />
          <AppFieldDescription>
            The code comes on WhatsApp. Your number signs you in and finds your test.
          </AppFieldDescription>
        </AppField>
      </At>
      <At top={386}>
        <ButtonStack>
          <PredictButton block>Send me a code</PredictButton>
          <PredictButton block variant="soft">
            Continue with Apple
            <AppleIcon />
          </PredictButton>
        </ButtonStack>
      </At>
      <At top={510}>
        <TextLink>Lost access to this number?</TextLink>
      </At>
      <IosKeyboard />
    </OnboardingPage>
  )
}
