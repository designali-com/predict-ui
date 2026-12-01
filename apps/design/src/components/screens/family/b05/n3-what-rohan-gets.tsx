import { FamilyRow, PersonAvatar, PredictButton } from "@workspace/ui/predict/app"

import { FAMILY_ASSETS, FamilyCard, FamilyCardText, FamilyCardTitle, FamilyScreen, FamilyTopBar } from "../b01/parts"

export const title = "N3 What Rohan gets"

// Figma 1248:57277: what Rohan is told when Meera goes quiet. Meera's card
// ("Mother. No reply for 3 days") with Call and Message, then "Meera has not
// replied" with what he shares and his quiet hours.
export default function WhatRohanGets() {
  return (
    <FamilyScreen>
      <FamilyTopBar />

      <FamilyCard className="top-[149px] gap-3">
        <div className="flex w-full items-center gap-3.5">
          <PersonAvatar
            name="Meera"
            src={FAMILY_ASSETS.meeraLarge}
            className="size-[57px] border-2 border-background ring-1 ring-brand dark:ring-primary"
          />
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <FamilyCardTitle>Meera</FamilyCardTitle>
            <FamilyCardText>Mother. No reply for 3 days</FamilyCardText>
          </div>
        </div>
        <div className="flex gap-2.5">
          <PredictButton className="flex-1">Call</PredictButton>
          <PredictButton variant="accent" className="flex-1 text-[15px] leading-5">
            Message
          </PredictButton>
        </div>
      </FamilyCard>

      <FamilyCard className="top-[330px] gap-3">
        <FamilyCardTitle>Meera has not replied</FamilyCardTitle>
        <FamilyCardText>3 days with no answer to the mood question. Meera asked us to tell you. This is all we know.</FamilyCardText>
        <div role="list">
          <FamilyRow title="What you share" status="Nothing yet" className="h-12" />
          <FamilyRow title="Quiet hours" status="10 pm to 7 am" className="h-12" />
        </div>
      </FamilyCard>
    </FamilyScreen>
  )
}
