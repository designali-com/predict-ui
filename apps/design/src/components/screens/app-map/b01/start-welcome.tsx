import { PhoneIcon } from "lucide-react"

import { AppleIcon, ButtonStack, PageLead, PageTitle, PredictButton } from "@workspace/ui/predict/app"

import { At, GlowLink, SignInPage } from "./parts"

export const title = "Start / Welcome"

// Figma 915:2488: the start screen. The PREDICT mark at the top, "Welcome" and
// "Your journey starts with here", Continue with Phone and Continue with Apple,
// and "Don't have an account? sign up" over the violet glow.
export default function StartWelcome() {
  return (
    <SignInPage>
      <At top={460}>
        <PageTitle className="leading-[1.2]">Welcome</PageTitle>
        <PageLead className="mt-1.5">Your journey starts with here</PageLead>
      </At>
      <At top={579}>
        <ButtonStack>
          <PredictButton block>
            Continue with Phone
            <PhoneIcon className="size-[13px] fill-current" strokeWidth={0} />
          </PredictButton>
          <PredictButton variant="soft" block>
            Continue with Apple
            <AppleIcon />
          </PredictButton>
        </ButtonStack>
      </At>
      <At top={722} className="flex-row justify-center gap-3 text-base text-white">
        <span>Don’t have an account?</span>
        <GlowLink>sign up</GlowLink>
      </At>
    </SignInPage>
  )
}
