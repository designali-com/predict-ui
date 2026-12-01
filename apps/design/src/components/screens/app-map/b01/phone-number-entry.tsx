import { AppInput, ButtonStack, PageLead, PageTitle, PredictButton } from "@workspace/ui/predict/app"

import { At, GlowLink, SignInPage } from "./parts"

export const title = "Phone number entry"

// Figma 915:2524: "What's your number?" with "The one you gave at your blood
// test.", the phone number field, Submit, Use different number, and "resend
// otp?" over the violet glow. (The app map shows this frame dimmed.)
export default function PhoneNumberEntry() {
  return (
    <SignInPage>
      <At top={223}>
        <PageTitle className="w-[248px] text-center">{"What's your number?"}</PageTitle>
        <PageLead className="mt-1.5 text-center">The one you gave at your blood test.</PageLead>
      </At>
      <At top={413}>
        <AppInput
          aria-label="Phone number"
          placeholder="Phone number"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          className="w-[290px] placeholder:text-foreground/40"
        />
      </At>
      <At top={579}>
        <ButtonStack>
          <PredictButton block>Submit</PredictButton>
          <PredictButton variant="soft" block>
            Use different number
          </PredictButton>
        </ButtonStack>
      </At>
      <At top={722}>
        <GlowLink>resend otp?</GlowLink>
      </At>
    </SignInPage>
  )
}
