"use client"

import * as React from "react"

import { ShareStrip, ShareSwitch } from "@workspace/ui/predict/app/family"

export function FamilySharing() {
  const [mood, setMood] = React.useState(true)
  const [sleep, setSleep] = React.useState(false)
  const shared = [mood && "mood", sleep && "sleep"].filter(Boolean)
  return (
    <div className="flex w-[370px] max-w-full flex-col gap-3 font-app text-foreground">
      <ShareStrip className="self-start">
        {shared.length ? `Asha sees your ${shared.join(" and ")}` : "Asha sees nothing yet"}
      </ShareStrip>
      <div className="flex flex-col rounded-[24px] bg-lavender px-[18px] py-1.5">
        <ShareSwitch label="Mood" checked={mood} onCheckedChange={setMood} />
        <ShareSwitch label="Sleep" checked={sleep} onCheckedChange={setSleep} />
        <ShareSwitch label="Blood tests" disabled />
      </div>
    </div>
  )
}
