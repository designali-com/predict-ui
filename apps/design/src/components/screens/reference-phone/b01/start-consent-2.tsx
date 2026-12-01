import { CalendarDaysIcon } from "lucide-react"

import { AppInput, PredictButton } from "@workspace/ui/predict/app"

import { StartHeading, StartPage, StartSlot } from "./parts"

export const title = "Start / Consent"

// Figma 903:210: "Recover your account / Confirm it is you." with the phone
// number and birth date fields and Send code.
export default function StartConsent2() {
  return (
    <StartPage>
      <StartHeading title="Recover your account" lead="Confirm it is you." top={187} leadTop={287} />
      <StartSlot top={354}>
        <AppInput aria-label="Phone number" placeholder="Phone number" type="tel" inputMode="tel" autoComplete="tel" />
      </StartSlot>
      <StartSlot top={420}>
        <div className="relative">
          <AppInput aria-label="Birth date" placeholder="DD / MM / YYYY" inputMode="numeric" className="ps-5 pe-12" />
          <CalendarDaysIcon
            aria-hidden
            className="pointer-events-none absolute end-5 top-1/2 size-[18px] -translate-y-1/2 text-subtle"
          />
        </div>
      </StartSlot>
      <StartSlot top={665}>
        <PredictButton block>Send code</PredictButton>
      </StartSlot>
    </StartPage>
  )
}
