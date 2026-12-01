"use client"

import { DetailCard, DetailCardAction, DetailCardText } from "@workspace/ui/predict/app/care"

export function CareDetailCard() {
  return (
    <div className="flex w-[358px] max-w-full flex-col gap-3 font-app">
      <DetailCard title="Thu, 3 Dec" action={<DetailCardAction>Change</DetailCardAction>}>
        <DetailCardText>10:30 with Dr. Mehta</DetailCardText>
        <DetailCardText>Clinic on MG Road</DetailCardText>
      </DetailCard>
      <DetailCard title="Allergies">
        <DetailCardText>None recorded.</DetailCardText>
      </DetailCard>
    </div>
  )
}
