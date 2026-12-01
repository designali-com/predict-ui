import { PageTitle, TextLink } from "@workspace/ui/predict/app/app-page"
import { AppField, AppFieldDescription, AppFieldLabel, AppInput } from "@workspace/ui/predict/app/app-field"
import { AppleIcon } from "@workspace/ui/predict/app/icons"
import { ButtonStack, PredictButton } from "@workspace/ui/predict/app/predict-button"
import {
  SurfaceCard,
  SurfaceCardDescription,
  SurfaceCardEyebrow,
  SurfaceCardTitle,
} from "@workspace/ui/predict/app/surface-card"

import { At, Lead, OnboardingPage } from "./parts"

export const title = "1c No connection"

// Figma 1012:2019: sign-in with no connection; the number is kept and the main action becomes "Try again".
export default function NoConnection() {
  return (
    <OnboardingPage back={false} markTop={58}>
      <At top={146}>
        <PageTitle className="w-[330px]">Your blood report, explained</PageTitle>
      </At>
      <At top={242}>
        <Lead className="w-[330px]">And the one thing worth doing about it.</Lead>
      </At>
      <At top={278}>
        <SurfaceCard
          tone="lavender"
          radius="md"
          className="w-[290px] gap-1.5 border-0 text-start shadow-none"
        >
          <SurfaceCardEyebrow>Example, not your result</SurfaceCardEyebrow>
          <SurfaceCardTitle size="lg">Vitamin D 31 ng/mL</SurfaceCardTitle>
          <SurfaceCardDescription>
            In your lab’s range, 30 to 100, near the low limit. Retest Vitamin D in March.
          </SurfaceCardDescription>
        </SurfaceCard>
      </At>
      <At top={426} className="w-[290px] text-start">
        <AppField>
          <AppFieldLabel>Mobile number</AppFieldLabel>
          <AppInput type="tel" inputMode="tel" defaultValue="+91 98765 43210" />
          <AppFieldDescription className="text-warning">
            No connection. Your number is kept here. Try again when you are back online.
          </AppFieldDescription>
        </AppField>
      </At>
      <At top={550}>
        <ButtonStack>
          <PredictButton block>Try again</PredictButton>
          <PredictButton block variant="soft">
            Continue with Apple
            <AppleIcon />
          </PredictButton>
        </ButtonStack>
      </At>
      <At top={672}>
        <TextLink>Lost access to this number?</TextLink>
      </At>
    </OnboardingPage>
  )
}
