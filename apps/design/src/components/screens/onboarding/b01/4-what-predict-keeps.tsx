import { ButtonStack, PredictButton } from "@workspace/ui/predict/app"

import { OnboardingPage, PageHeading, PromiseCard, PromiseSection } from "./parts"

export const title = "4 What Predict keeps"

// Figma 931:1058: the short promise before agreeing: what Predict keeps, who sees it, what asks later and how to leave.
export default function WhatPredictKeeps() {
  return (
    <OnboardingPage back top={112}>
      <PageHeading
        title="What Predict keeps"
        lead="To use Predict, we keep your reports and explain them to you."
        titleWidth={362}
        leadWidth={313}
        leadGap={10}
      />
      <PromiseCard className="mt-6 gap-[18px]">
        <PromiseSection title="What we keep">
          Your reports, name, birth date and number. Readings and logs only if you add them.
        </PromiseSection>
        <PromiseSection title="Who sees it">You. Family and doctors see only what you share.</PromiseSection>
        <PromiseSection title="What asks you later">
          Predict AI and reminders start off. Each asks you when you need it.
        </PromiseSection>
        <PromiseSection title="How to leave">
          Get a copy or delete your account in You. A clinic that tested you keeps its own record.
        </PromiseSection>
      </PromiseCard>
      <ButtonStack className="mt-2.5 gap-2">
        <PredictButton variant="ghost" size="md" block className="h-12 text-sm underline underline-offset-2">
          Read the full notice
        </PredictButton>
        <PredictButton block>Agree and continue</PredictButton>
      </ButtonStack>
    </OnboardingPage>
  )
}
