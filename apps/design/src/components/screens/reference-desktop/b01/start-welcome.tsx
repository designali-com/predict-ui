import { Phone } from "lucide-react"
import { AppleIcon } from "@workspace/ui/predict/app/icons"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { WelcomePage } from "./parts"

export const title = "Start / Welcome"

// Figma 903:9862: desktop sign-in welcome, the wordmark bar, "Welcome", phone and Google sign-in, and a sign-up link.
export default function StartWelcome() {
  return (
    <WelcomePage>
      <div className="flex w-[290px] -translate-y-[35px] flex-col items-center">
        <h1 className="text-[40px] leading-none text-foreground">Welcome</h1>
        <p className="mt-3 text-base leading-none text-foreground">Your journey starts with here</p>
        <div className="mt-[54px] flex w-full flex-col gap-3">
          <PredictButton block>
            Continue with Phone
            <Phone className="size-[13px] fill-current" />
          </PredictButton>
          <PredictButton variant="soft" block>
            Continue with Google
            <AppleIcon className="size-3.5" />
          </PredictButton>
        </div>
        <p className="mt-[35px] flex gap-2.5 text-base leading-none text-foreground">
          Don’t have an account?
          <a href="#" className="underline underline-offset-2">
            sign up
          </a>
        </p>
      </div>
    </WelcomePage>
  )
}
