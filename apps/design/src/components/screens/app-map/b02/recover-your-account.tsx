import { AppInput, PredictButton } from "@workspace/ui/predict/app"

import { At, DateInput, StartHeading, StartMark, StartPage } from "./parts"

export const title = "Recover your account"

// Figma 915:2777: account recovery: confirm it is you with your phone number and birth date, then send a code.
export default function RecoverYourAccount() {
  return (
    <StartPage>
      <StartMark top={82} />
      <StartHeading title="Recover your account" lead="Confirm it is you." titleTop={187} leadTop={287} />
      <At top={354} className="w-[290px]">
        <AppInput type="tel" inputMode="tel" autoComplete="tel" placeholder="Phone number" aria-label="Phone number" />
      </At>
      <At top={420} className="w-[290px]">
        <DateInput />
      </At>
      <At top={665} className="w-[290px]">
        <PredictButton block>Send code</PredictButton>
      </At>
    </StartPage>
  )
}
