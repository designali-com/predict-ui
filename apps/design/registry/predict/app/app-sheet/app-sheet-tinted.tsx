"use client"

import { AppSheet, AppSheetDescription, AppSheetTitle } from "@workspace/ui/predict/app/app-sheet"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

export function AppSheetTinted() {
  return (
    <div className="relative h-[360px] w-[402px] max-w-full overflow-hidden rounded-[35px] bg-background font-app text-foreground ring-1 ring-foreground/10">
      <p className="p-8 text-2xl">Your plan</p>
      <AppSheet
        aria-label="Pause your plan"
        scrimClassName="bg-brand/30"
        handleClassName="h-[5px] w-11 bg-[#dadada] dark:bg-white/25"
      >
        <AppSheetTitle>Pause your plan?</AppSheetTitle>
        <AppSheetDescription>You can start it again at any time.</AppSheetDescription>
        <PredictButton variant="soft" block>
          Pause for a week
        </PredictButton>
      </AppSheet>
    </div>
  )
}
