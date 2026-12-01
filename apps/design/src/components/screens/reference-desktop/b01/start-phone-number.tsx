import { AppField, AppInput } from "@workspace/ui/predict/app/app-field"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { WelcomePage } from "./parts"

export const title = "Start / Phone number"

// Figma 903:9892: desktop sign-in, "What's your number?" with a phone field, Submit, Use different number and resend.
export default function StartPhoneNumber() {
  return (
    <WelcomePage>
      <div className="flex w-[290px] -translate-y-[80px] flex-col items-center text-center">
        <h1 className="text-[40px] leading-[46px] text-foreground">What’s your number?</h1>
        <p className="mt-1.5 text-base leading-none text-foreground">The one you gave at your blood test.</p>
        <AppField className="mt-[82px]">
          <AppInput type="tel" inputMode="tel" aria-label="Phone number" placeholder="Phone number" />
        </AppField>
        <div className="mt-[118px] flex w-full flex-col gap-3">
          <PredictButton block>Submit</PredictButton>
          <PredictButton variant="soft" block>
            Use different number
          </PredictButton>
        </div>
        <a href="#" className="mt-[35px] text-base leading-none text-foreground underline underline-offset-2">
          resend otp?
        </a>
      </div>
    </WelcomePage>
  )
}
