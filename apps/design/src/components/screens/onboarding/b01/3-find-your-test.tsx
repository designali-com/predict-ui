import { AppInput, ButtonStack, PredictButton } from "@workspace/ui/predict/app"

import { DateInput, OnboardingPage, PageHeading, PillField } from "./parts"

export const title = "3 Find your test"

// Figma 931:1105: name and birth date as on the lab slip, so Predict can find the test.
export default function FindYourTest() {
  return (
    <OnboardingPage back markTop={82} top={187}>
      <PageHeading
        title="Find your test"
        lead="Type them as they are on your lab slip. No test yet? Carry on, you can add one later."
        titleWidth={346}
        leadWidth={310}
      />
      <PillField label="Name" help="One name is fine." className="mt-[41px]">
        <AppInput placeholder="As on your lab slip" autoComplete="name" />
      </PillField>
      <PillField label="Birth date" help="Year only is fine." className="mt-[18px]">
        <DateInput />
      </PillField>
      <ButtonStack className="mt-[38px]">
        <PredictButton block>Continue</PredictButton>
      </ButtonStack>
    </OnboardingPage>
  )
}
