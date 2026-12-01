"use client"

import { PersonAvatar } from "@workspace/ui/predict/app/person-avatar"

export function PersonAvatarSizes() {
  return (
    <div className="flex flex-col items-center gap-6 font-app">
      <div className="flex items-end gap-4">
        {(["sm", "md", "lg", "xl"] as const).map((size) => (
          <PersonAvatar key={size} name="Rohan Shah" src="/app/avatar-rohan.png" size={size} />
        ))}
      </div>
      <div className="flex items-end gap-4">
        {(["sm", "md", "lg", "xl"] as const).map((size) => (
          <PersonAvatar key={size} name="Meera" size={size} />
        ))}
      </div>
    </div>
  )
}
