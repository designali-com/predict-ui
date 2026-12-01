"use client"

import { AppButton } from "@workspace/ui/predict/app/app-glass"

export function AppGlassButton() {
  return (
    <div
      data-slot="app-screen"
      className="flex flex-wrap items-center justify-center gap-3 rounded-[35px] bg-[linear-gradient(135deg,var(--lavender),var(--background))] p-8 font-app"
    >
      <AppButton size="lg">Book a visit</AppButton>
      <AppButton variant="secondary" size="lg">
        Not now
      </AppButton>
      <AppButton variant="destructive" size="lg">
        Delete
      </AppButton>
      <AppButton variant="outlineglass" size="lg">
        Clear glass
      </AppButton>
      <AppButton variant="ghost" size="lg">
        Plain
      </AppButton>
    </div>
  )
}
