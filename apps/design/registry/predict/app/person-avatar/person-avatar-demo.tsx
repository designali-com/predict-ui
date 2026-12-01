"use client"

import { PersonAvatar } from "@workspace/ui/predict/app/person-avatar"

export function PersonAvatarDemo() {
  return (
    <div className="flex items-center gap-4 font-app">
      <PersonAvatar name="Rohan Shah" src="/app/avatar-rohan.png" size="lg" />
      <PersonAvatar name="Asha Mehta" size="lg" />
    </div>
  )
}
