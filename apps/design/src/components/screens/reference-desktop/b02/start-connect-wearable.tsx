"use client"

import { WatchIcon } from "lucide-react"

import { CenterLayout, DesktopPage, GoodToKnow, PrimaryAction, RowsCard } from "./parts"

export const title = "Start / Connect wearable"

const DEVICES = ["Apple Watch", "Fitbit", "Garmin", "Oura Ring", "Predict band"]

// Figma 903:10221: connecting a wearable on desktop. Five devices, all not connected, "Skip for now" and a note about Devices.
export default function StartConnectWearable() {
  return (
    <DesktopPage>
      <CenterLayout
        top={266}
        title="Connect a wearable"
        lead="Add one now or later."
        note={<GoodToKnow center>You can add or remove a wearable any time in You, then Devices.</GoodToKnow>}
      >
        <RowsCard
          label="Wearables"
          rows={DEVICES.map((device) => ({ icon: <WatchIcon />, title: device, meta: "Not connected" }))}
        />
        <PrimaryAction>Skip for now</PrimaryAction>
      </CenterLayout>
    </DesktopPage>
  )
}
