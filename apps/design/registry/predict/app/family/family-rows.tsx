"use client"

import { FamilyRow } from "@workspace/ui/predict/app/family"

export function FamilyRows() {
  return (
    <div role="list" className="flex w-[370px] max-w-full flex-col rounded-[24px] bg-lavender px-[18px] py-1 font-app">
      <FamilyRow title="Asha" status="Sees mood, sleep" />
      <FamilyRow title="Meera" status="Invite sent" />
      <FamilyRow title="Who sees what" />
    </div>
  )
}
