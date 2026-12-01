import { AppInput, PageTitle, PredictButton } from "@workspace/ui/predict/app"

import { GlowLink } from "../b01/parts"
import { MenuPage } from "./parts"

export const title = "Invite someone"

// Figma 917:1108: Invite someone ("They choose what to share."): name and phone
// number fields, Send invite, and the white "resend otp?" link over the band.
export default function InviteSomeone() {
  return (
    <MenuPage header="back">
      <div className="absolute top-[223px] left-0 z-10 flex w-[402px] flex-col items-center text-center">
        <PageTitle className="w-[248px]">Invite someone</PageTitle>
        <p className="mt-2 text-base leading-[1.2] text-foreground">They choose what to share.</p>
      </div>
      <form
        className="absolute top-[413px] left-1/2 z-10 flex w-[290px] -translate-x-1/2 flex-col gap-3"
        onSubmit={(event) => event.preventDefault()}
      >
        <AppInput aria-label="Name" placeholder="Name" autoComplete="name" />
        <AppInput aria-label="Phone number" placeholder="Phone number" type="tel" autoComplete="tel" />
        <PredictButton type="submit" block className="mt-[46px]">
          Send invite
        </PredictButton>
      </form>
      <div className="absolute top-[722px] left-0 z-10 flex w-[402px] justify-center">
        <GlowLink>resend otp?</GlowLink>
      </div>
    </MenuPage>
  )
}
