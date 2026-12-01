"use client"

import { DialRing } from "@workspace/ui/predict/app/body-hero"
import { RingPerson, RingStatus } from "@workspace/ui/predict/app/family"

const people = [
  { name: "Asha", step: -2 },
  { name: "Rohan", step: 0 },
  { name: "Meera", step: 2 },
]

export function FamilyDemo() {
  return (
    <div className="relative h-[340px] w-[402px] max-w-full overflow-hidden rounded-[35px] bg-background font-app text-foreground ring-1 ring-foreground/10">
      <DialRing />
      {people.map((person) => (
        <RingPerson key={person.name} step={person.step} name={person.name} src="/app/avatar-rohan.png" />
      ))}
      <RingStatus
        className="absolute top-[240px] left-1/2 -translate-x-1/2"
        title="No one has asked for help"
        description="Asha checked in 2 hours ago"
      />
    </div>
  )
}
