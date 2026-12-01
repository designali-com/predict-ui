"use client"

import { ChangeCard } from "@workspace/ui/predict/app/family"

export function FamilyChanges() {
  return (
    <div role="list" className="flex w-[370px] max-w-full flex-col gap-2 font-app">
      <ChangeCard title="Steps up">5,500 a day. Walks resumed.</ChangeCard>
      <ChangeCard title="Slept longer">7 h 40 m last night, 30 minutes more than usual.</ChangeCard>
    </div>
  )
}
