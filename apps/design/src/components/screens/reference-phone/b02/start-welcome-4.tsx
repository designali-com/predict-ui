import { BellRing } from "lucide-react"

import { PageLead, PageTitle, StatusBar, VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { ButtonStack, PredictButton } from "@workspace/ui/predict/app/predict-button"

import { Screen } from "../../screen"

export const title = "Start / Welcome"

// Figma 903:137: the start flow's notifications step (named Start / Welcome
// in Figma). Know when it is ready: the ringing bell, "We will tell you the
// moment your report lands.", Allow notifications and Not now.
export default function StartWelcome4() {
  return (
    <Screen>
      <VioletBackdrop />
      <StatusBar />
      <BellRing
        aria-hidden
        strokeWidth={2.25}
        className="absolute top-[253px] left-[165px] size-[72px] fill-brand/90 text-brand dark:fill-primary/80 dark:text-primary"
      />
      <PageTitle className="absolute top-[404px] left-1/2 w-[220px] -translate-x-1/2 text-center leading-[1.2]">
        Know when it is ready
      </PageTitle>
      <PageLead className="absolute top-[512px] left-1/2 w-[219px] -translate-x-1/2 text-center">
        We will tell you the moment your report lands.
      </PageLead>
      <ButtonStack className="absolute top-[579px] left-1/2 -translate-x-1/2 gap-3">
        <PredictButton block>Allow notifications</PredictButton>
        <PredictButton variant="accent" block className="text-sm leading-5">
          Not now
        </PredictButton>
      </ButtonStack>
    </Screen>
  )
}
