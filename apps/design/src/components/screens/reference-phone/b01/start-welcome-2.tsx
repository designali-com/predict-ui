import { PhoneIcon } from "lucide-react"

import { AppleIcon, PredictButton } from "@workspace/ui/predict/app"

import { GlowLink, StartPage, StartSlot } from "./parts"

export const title = "Start / Welcome"

// Figma 903:118: the welcome page. The mark, "Welcome / Your journey starts with
// here", Continue with Phone, Continue with Apple and the sign up link on the glow.
export default function StartWelcome2() {
  return (
    <StartPage>
      <h1 className="absolute top-[460px] left-1/2 -translate-x-1/2 text-[40px] leading-[1.2] whitespace-nowrap">
        Welcome
      </h1>
      <p className="absolute top-[512px] left-1/2 -translate-x-1/2 text-base whitespace-nowrap">
        Your journey starts with here
      </p>
      <StartSlot top={579}>
        <PredictButton block>
          Continue with Phone
          <PhoneIcon className="size-[13px]" fill="currentColor" strokeWidth={0} />
        </PredictButton>
      </StartSlot>
      <StartSlot top={639}>
        <PredictButton variant="soft" block>
          Continue with Apple
          <AppleIcon />
        </PredictButton>
      </StartSlot>
      <p className="absolute top-[722px] left-1/2 flex -translate-x-1/2 items-baseline gap-3 text-base whitespace-nowrap text-white">
        Don’t have an account?
        <GlowLink>sign up</GlowLink>
      </p>
    </StartPage>
  )
}
