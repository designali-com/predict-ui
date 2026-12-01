import { AppInput, PageLead, PageTitle, PredictButton } from "@workspace/ui/predict/app"

import { FamilyScreen, FamilyTopBar } from "../b01/parts"

export const title = "Add a child"

// Figma 977:3884: adding a child under 18. "Add a child", their date of birth,
// name and own phone number, and Continue.
export default function AddAChild() {
  return (
    <FamilyScreen>
      <FamilyTopBar />
      <div className="absolute inset-x-0 top-[209px] z-10 flex flex-col items-center">
        <PageTitle className="text-center">Add a child</PageTitle>
        <PageLead className="mt-2">For someone under 18 in your care.</PageLead>

        <form className="mt-[78px] flex w-[290px] flex-col gap-3" onSubmit={(event) => event.preventDefault()}>
          <AppInput aria-label="Date of birth" placeholder="DD / MM / YYYY" inputMode="numeric" className="text-[15px]" />
          <AppInput aria-label="Name" defaultValue="Aarav" className="text-[15px]" />
          <AppInput aria-label="Aarav’s own phone number" type="tel" placeholder="Aarav’s own phone number" className="text-[15px]" />
          <PredictButton type="submit" block className="mt-3">
            Continue
          </PredictButton>
        </form>
      </div>
    </FamilyScreen>
  )
}
