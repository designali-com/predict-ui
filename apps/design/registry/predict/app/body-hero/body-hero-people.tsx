"use client"

import { BodyHero, DialMarker, Greeting } from "@workspace/ui/predict/app/body-hero"
import { PersonAvatar } from "@workspace/ui/predict/app/person-avatar"

const people = [
  { name: "Asha", step: -2 },
  { name: "Rohan", step: 0, src: "/app/avatar-rohan.png" },
  { name: "Meera", step: 2 },
]

export function BodyHeroPeople() {
  return (
    <div className="relative h-[420px] w-[402px] overflow-hidden rounded-[35px] bg-background font-app text-foreground ring-1 ring-foreground/10">
      <BodyHero
        notch={false}
        dial={people.map((person) => (
          <DialMarker key={person.name} step={person.step} tilt={false}>
            <PersonAvatar name={person.name} src={person.src} size={person.step === 0 ? "lg" : "md"} />
          </DialMarker>
        ))}
      />
      <Greeting greeting="Your family," name="3 people" avatar={<PersonAvatar name="Rohan" size="lg" />} />
    </div>
  )
}
