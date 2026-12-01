"use client"

import { BloodTestIcon, ClockIcon } from "@workspace/ui/predict/app/icons"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"

export function PersonAvatarIconTile() {
  return (
    <div className="flex items-center gap-4 rounded-[24px] bg-lavender/30 p-6 font-app">
      <IconTile>M</IconTile>
      <IconTile>
        <BloodTestIcon />
      </IconTile>
      <IconTile tone="white">
        <ClockIcon />
      </IconTile>
      <IconTile tone="brand">A</IconTile>
    </div>
  )
}
