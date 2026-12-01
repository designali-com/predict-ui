import { AppInput, PageLead, PageTitle, PredictButton } from "@workspace/ui/predict/app"

import { FamilyScreen, FamilyTopBar } from "./parts"

export const title = "2 Invite"

// Figma 976:5327: inviting Meera. "Invite someone", her name and number, the
// note that only this number works, and Send invite.
export default function Invite() {
  return (
    <FamilyScreen>
      <FamilyTopBar />
      <div className="absolute inset-x-0 top-[223px] z-10 flex flex-col items-center">
        <PageTitle className="w-[248px] text-center">Invite someone</PageTitle>
        <PageLead className="mt-1.5">They choose what to share.</PageLead>

        <form className="mt-[71px] flex w-[290px] flex-col items-center" onSubmit={(event) => event.preventDefault()}>
          <AppInput aria-label="Name" defaultValue="Meera" className="text-[15px]" />
          <AppInput aria-label="Phone number" type="tel" defaultValue="+91 90000 00000" className="mt-3 text-[15px]" />
          <p className="mt-[15px] text-[15px] whitespace-nowrap text-foreground/70">
            Tell Meera to expect it. Only this number works.
          </p>
          <PredictButton type="submit" block className="mt-7">
            Send invite
          </PredictButton>
        </form>
      </div>
    </FamilyScreen>
  )
}
