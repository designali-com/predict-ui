"use client"

import { ShareSwitch } from "@workspace/ui/predict/app/family"
import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { CenterLayout, DesktopPage, GoodToKnow, PrimaryAction } from "./parts"

export const title = "Start / Permissions"

const READS = [
  { label: "Heart rate and HRV", on: true },
  { label: "Sleep", on: true },
  { label: "Breathing and oxygen", on: false },
  { label: "Temperature", on: false },
  { label: "Activity", on: true },
]

// Figma 903:10047: what Predict may read from the wearable, on desktop. Five switches, "Allow selected", and a note they can be turned off later.
export default function StartPermissions() {
  return (
    <DesktopPage>
      <CenterLayout
        top={276}
        title="What Predict reads"
        lead="Choose what we may read from your wearable."
        note={<GoodToKnow center>You can turn any of these off later.</GoodToKnow>}
      >
        <SurfaceCard tone="lavender" padding="none" className="w-full p-2">
          <div className="flex flex-col divide-y divide-brand/8 dark:divide-white/10">
            {READS.map((read) => (
              <ShareSwitch
                key={read.label}
                label={read.label}
                defaultChecked={read.on}
                className="h-auto px-3 py-4"
              />
            ))}
          </div>
        </SurfaceCard>
        <PrimaryAction>Allow selected</PrimaryAction>
      </CenterLayout>
    </DesktopPage>
  )
}
