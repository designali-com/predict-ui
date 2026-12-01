import { ChangeCard, FamilyRow, PredictButton } from "@workspace/ui/predict/app"

import { FAMILY_ASSETS, FamilyCard, FamilyCardText, FamilyCardTitle, FamilyScreen, FamilyTopBar } from "./parts"

export const title = "7 Meera"

// Figma 1238:52893: Meera's page. Her photo with Call and Say hello, what she
// shared in the last 7 days, and Messages, What you share and Quiet hours.
export default function Meera() {
  return (
    <FamilyScreen>
      <FamilyTopBar owner="meera" strip="Rohan sees nothing yet" />

      <FamilyCard className="top-[139px] gap-3">
        <div className="flex items-center gap-3.5">
          <img
            src={FAMILY_ASSETS.meeraLarge}
            alt="Meera"
            width={57}
            height={57}
            className="size-[57px] shrink-0 rounded-full object-cover ring-2 ring-brand dark:ring-primary"
            draggable={false}
          />
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <FamilyCardTitle>Meera</FamilyCardTitle>
            <FamilyCardText>Mother. Last heard 8:10 am</FamilyCardText>
          </div>
        </div>
        <div className="flex gap-2.5">
          <PredictButton className="w-[145px]">Call</PredictButton>
          <PredictButton
            variant="outline"
            className="w-[143px] border-brand/35 bg-lavender text-[15px] leading-5 hover:bg-lavender"
          >
            Say hello
          </PredictButton>
        </div>
      </FamilyCard>

      <FamilyCard className="top-[320px] gap-3">
        <FamilyCardTitle>Recent changes</FamilyCardTitle>
        <FamilyCardText>What Meera shared, last 7 days</FamilyCardText>
        <div role="list" className="flex flex-col gap-3">
          <ChangeCard title="Steps up">5,500 a day. Walks resumed.</ChangeCard>
          <ChangeCard title="Said how they feel">Today, 8:10 am</ChangeCard>
        </div>
      </FamilyCard>

      <FamilyCard className="top-[610px] gap-3">
        <div role="list" className="flex flex-col gap-3">
          <FamilyRow title="Messages" status="Reached home" className="h-12" />
          <FamilyRow title="What you share" status="Nothing yet" className="h-12" />
          <FamilyRow title="Quiet hours" status="10 pm to 7 am" className="h-12" />
        </div>
      </FamilyCard>
    </FamilyScreen>
  )
}
