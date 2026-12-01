"use client"

import { Greeting } from "@workspace/ui/predict/app/body-hero"
import { PersonAvatar } from "@workspace/ui/predict/app/person-avatar"

export function BodyHeroGreeting() {
  return (
    <div className="flex w-[402px] max-w-full flex-col gap-2 font-app">
      <Greeting name="Rohan" avatarSrc="/app/avatar-rohan.png" className="pt-6" />
      <Greeting
        greeting="Good Evening,"
        name="Meera"
        avatar={<PersonAvatar name="Meera" size="lg" />}
        className="pt-6"
      />
    </div>
  )
}
