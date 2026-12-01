"use client"

import { ShareSwitch } from "@workspace/ui/predict/app/family"
import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { DesktopRefPage } from "./parts"

export const title = "Family / Custom sharing"

// Figma 903:12618: What you share with Mum on desktop, switches for score, sleep, blood results and medicines.
const settings = [
  { label: "Score", on: true },
  { label: "Sleep", on: true },
  { label: "Blood results", on: false },
  { label: "Medicines", on: false },
]

export default function FamilyCustomSharing() {
  return (
    <DesktopRefPage title="What you share" lead="With Mum.">
      <SurfaceCard tone="lavender" padding="none" className="w-full p-2">
        <div className="flex flex-col divide-y divide-black/10 dark:divide-white/10">
          {settings.map(({ label, on }) => (
            <ShareSwitch key={label} label={label} defaultChecked={on} className="h-[61px] px-3" />
          ))}
        </div>
      </SurfaceCard>
    </DesktopRefPage>
  )
}
