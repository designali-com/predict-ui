"use client"

import { PersonAvatar } from "@workspace/ui/predict/app/person-avatar"

export function PersonAvatarRing() {
  return (
    <div className="flex items-center gap-4 font-app">
      <PersonAvatar name="Rohan Shah" src="/app/avatar-rohan.png" size="md" ring />
      <PersonAvatar name="Rohan Shah" src="/app/avatar-rohan.png" size="lg" ring />
    </div>
  )
}
