"use client"

import * as React from "react"
import { Lock } from "lucide-react"

import { AppToast, PredictButton } from "@workspace/ui/predict/app"

import { FamilyConfirmation, FamilyScreen, FamilyTopBar } from "./parts"

export const title = "R3"

// Figma 1238:53438: on Meera's phone, a report Rohan shared was declined. "The
// report is gone", what Rohan sees, Done, and the Declined toast with Undo.
export default function R3() {
  const [declined, setDeclined] = React.useState(true)
  return (
    <FamilyScreen>
      <FamilyTopBar owner="meera" />
      <FamilyConfirmation
        icon={<Lock strokeWidth={2} />}
        title="The report is gone"
        text="It is deleted from Rohan’s account and was never added to yours. Rohan sees that it was deleted, and nothing about what was in it."
      >
        <PredictButton block>Done</PredictButton>
      </FamilyConfirmation>
      {declined ? (
        <AppToast className="absolute top-[703px] left-6 z-30 w-[354px] border-[1.25px] border-white/85 bg-[linear-gradient(rgb(235_229_255/0.2),rgb(235_229_255/0.2)),linear-gradient(rgb(51_0_102/0.6),rgb(51_0_102/0.6))] py-6 pr-3 pl-[18px] text-[15px] leading-[1.3] font-medium text-white shadow-[inset_0_0_30px_rgb(66_0_128/0.2),0_14px_36px_rgb(20_0_56/0.38)] dark:border-white/20 dark:bg-[linear-gradient(rgb(235_229_255/0.2),rgb(235_229_255/0.2)),linear-gradient(rgb(51_0_102/0.6),rgb(51_0_102/0.6))]">
          <span>Declined.</span>
          <button
            type="button"
            onClick={() => setDeclined(false)}
            className="-my-3 flex h-11 w-[45px] items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            Undo
          </button>
        </AppToast>
      ) : null}
    </FamilyScreen>
  )
}
