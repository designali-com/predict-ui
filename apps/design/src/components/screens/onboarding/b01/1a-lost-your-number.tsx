import { AppInput, ButtonStack, PredictButton, TextLink } from "@workspace/ui/predict/app"

import { AppleButton, OnboardingPage, PageHeading, PillField } from "./parts"

export const title = "1a Lost your number"

// Figma 933:970: signing in without the phone number: an email field for a code, Apple, and a way to contact Predict.
export default function LostYourNumber() {
  return (
    <OnboardingPage back markTop={82} top={223}>
      <PageHeading
        title="Lost your number?"
        lead="Sign in another way, if your account has one."
        titleWidth={248}
        leadWidth={290}
      />
      <PillField label="Email" className="mt-7">
        <AppInput type="email" autoComplete="email" placeholder="name@example.com" />
      </PillField>
      <ButtonStack className="mt-[62px]">
        <PredictButton block>Email me a code</PredictButton>
        <AppleButton />
      </ButtonStack>
      <TextLink className="mt-[35px]">None of these? Contact us</TextLink>
    </OnboardingPage>
  )
}
