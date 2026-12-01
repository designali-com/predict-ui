"use client"

import * as React from "react"

import { AppToast } from "@workspace/ui/predict/app"

import { FamilyScreen, FamilyTopBar } from "../b01/parts"
import { ShareCard, type ShareItem } from "./parts"

export const title = "Stop sharing and leave"

// Figma 1248:56504: every switch in "What you share with Meera" is off, and the
// violet toast says "Stopped. Meera is not told." with Undo.
export default function StopSharingAndLeave() {
  const [shared, setShared] = React.useState<Set<ShareItem>>(() => new Set())
  const [toast, setToast] = React.useState(true)

  const change = (item: ShareItem, on: boolean) => {
    setShared((current) => {
      const next = new Set(current)
      if (on) next.add(item)
      else next.delete(item)
      return next
    })
  }

  return (
    <FamilyScreen>
      <FamilyTopBar strip="Meera sees 2 things" />
      <ShareCard shared={shared} onSharedChange={change} />
      {toast ? (
        <AppToast className="absolute top-[703px] left-6 z-30 w-[354px] border-[1.25px] border-white/85 bg-[linear-gradient(rgb(235_229_255/0.2),rgb(235_229_255/0.2)),linear-gradient(rgb(51_0_102/0.6),rgb(51_0_102/0.6))] py-2.5 ps-[18px] pe-3 text-[15px] font-medium text-white shadow-[inset_0_0_30px_rgb(66_0_128/0.2),0_14px_36px_rgb(20_0_56/0.38)] dark:bg-[linear-gradient(rgb(235_229_255/0.08),rgb(235_229_255/0.08)),linear-gradient(rgb(51_0_102/0.8),rgb(51_0_102/0.8))]">
          <span>Stopped. Meera is not told.</span>
          <button
            type="button"
            className="flex h-11 w-12 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            onClick={() => {
              setShared(new Set<ShareItem>(["Mood", "Steps and activity"]))
              setToast(false)
            }}
          >
            Undo
          </button>
        </AppToast>
      ) : null}
    </FamilyScreen>
  )
}
