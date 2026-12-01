"use client"

import { BodyHero, DialWeek, Greeting } from "@workspace/ui/predict/app/body-hero"

const week = ["28", "29", "30", "1", "2", "3", "4"]

export function BodyHeroDemo() {
  return (
    <div className="relative h-[620px] w-[402px] overflow-hidden rounded-[35px] bg-background font-app text-foreground ring-1 ring-foreground/10">
      <BodyHero src="/app/body.png" dial={<DialWeek days={week} selected={3} />} />
      <Greeting name="Rohan" avatarSrc="/app/avatar-rohan.png" />
    </div>
  )
}
