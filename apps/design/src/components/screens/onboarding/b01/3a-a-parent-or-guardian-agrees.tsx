import { ButtonStack, PredictButton } from "@workspace/ui/predict/app"

import { OnboardingPage, PageHeading, PhoneInput, PillField } from "./parts"

export const title = "3a A parent or guardian agrees"

// Figma 981:1437: for someone under 18: an adult's mobile number, so they can agree and prove they are an adult.
export default function AParentOrGuardianAgrees() {
  return (
    <OnboardingPage back markTop={82} top={187}>
      <PageHeading
        title="A parent or guardian agrees"
        lead="You are under 18. An adult agrees for you, and proves they are an adult with DigiLocker and an ID photo."
        titleWidth={312}
        leadWidth={310}
      />
      <PillField label="Their mobile number" className="mt-[18px]">
        <PhoneInput />
      </PillField>
      <ButtonStack className="mt-[52px]">
        <PredictButton block>Ask them to agree</PredictButton>
      </ButtonStack>
    </OnboardingPage>
  )
}
