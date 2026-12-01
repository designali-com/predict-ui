import { BellRingIcon } from "lucide-react"

import { PageTitle } from "@workspace/ui/predict/app/app-page"
import { ButtonStack, PredictButton } from "@workspace/ui/predict/app/predict-button"

import { At, Lead, OnboardingPage } from "./parts"

export const title = "5a Notifications blocked"

// Figma 933:1117: notifications are switched off for Predict, with a way to Settings or "Not now".
export default function NotificationsBlocked() {
  return (
    <OnboardingPage markTop={null}>
      <At top={253}>
        <BellRingIcon aria-hidden="true" className="size-[72px] text-brand dark:text-primary" strokeWidth={1.75} />
      </At>
      <At top={404}>
        <PageTitle className="w-[220px]">Notifications are off</PageTitle>
      </At>
      <At top={512}>
        <Lead className="w-[290px]">Predict can’t tell you when your report lands. Turn them on in Settings.</Lead>
      </At>
      <At top={579}>
        <ButtonStack className="gap-3">
          <PredictButton block>Open Settings</PredictButton>
          <PredictButton block variant="accent" className="text-sm leading-5">
            Not now
          </PredictButton>
        </ButtonStack>
      </At>
    </OnboardingPage>
  )
}
