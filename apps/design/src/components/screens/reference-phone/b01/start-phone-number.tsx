import { AppInput, PredictButton } from "@workspace/ui/predict/app"

import { GlowLink, StartHeading, StartPage, StartSlot } from "./parts"

export const title = "Start / Phone number"

// Figma 903:161: "What's your number?" with the phone number field, Submit, Use
// different number and "resend otp?" on the glow.
export default function StartPhoneNumber() {
  return (
    <StartPage>
      <StartHeading
        title="What's your number?"
        lead="The one you gave at your blood test."
        top={223}
        leadTop={317}
      />
      <StartSlot top={413}>
        <AppInput aria-label="Phone number" placeholder="Phone number" type="tel" inputMode="tel" autoComplete="tel" />
      </StartSlot>
      <StartSlot top={579}>
        <PredictButton block>Submit</PredictButton>
      </StartSlot>
      <StartSlot top={639}>
        <PredictButton variant="soft" block>
          Use different number
        </PredictButton>
      </StartSlot>
      <GlowLink className="absolute top-[722px] left-1/2 -translate-x-1/2">resend otp?</GlowLink>
    </StartPage>
  )
}
