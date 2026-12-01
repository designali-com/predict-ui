import { AppInput } from "@workspace/ui/predict/app/app-field"
import { PageLead, PageTitle } from "@workspace/ui/predict/app/app-page"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { PhonePage } from "./parts"

export const title = "iPhone 18 Pro - 193"

// Figma 906:24977: Invite someone. "They choose what to share." Name and Phone
// number fields and Send invite.
export default function IPhone18Pro193() {
  return (
    <PhonePage dock="today-menu">
      <div className="absolute inset-x-0 top-[223px] z-10 flex flex-col items-center text-center">
        <PageTitle className="w-[248px]">Invite someone</PageTitle>
        <PageLead className="mt-1.5">They choose what to share.</PageLead>
      </div>
      <form className="absolute top-[413px] left-1/2 z-10 flex w-[290px] -translate-x-1/2 flex-col gap-3">
        <AppInput aria-label="Name" placeholder="Name" autoComplete="name" />
        <AppInput aria-label="Phone number" placeholder="Phone number" type="tel" autoComplete="tel" />
        <PredictButton type="submit" block className="mt-[46px]">
          Send invite
        </PredictButton>
      </form>
    </PhonePage>
  )
}
