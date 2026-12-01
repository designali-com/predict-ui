"use client"

import { ProfileTopBar } from "@workspace/ui/predict/app/care"

export function CareProfileTopBar() {
  return (
    <div className="relative h-[140px] w-[402px] max-w-full overflow-hidden rounded-[35px] bg-background font-app text-foreground ring-1 ring-foreground/10">
      <ProfileTopBar name="Rohan" avatarSrc="/app/avatar-rohan.png" />
    </div>
  )
}
