"use client"

import { AppSheet, AppSheetDescription, AppSheetTitle } from "@workspace/ui/predict/app/app-sheet"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

export function AppSheetPlain() {
  return (
    <div className="relative h-[320px] w-[402px] max-w-full overflow-hidden rounded-[35px] bg-lavender/40 font-app text-foreground ring-1 ring-foreground/10">
      <AppSheet scrim={false} handle={false} aria-label="Mark as reviewed">
        <AppSheetTitle>Mark as reviewed</AppSheetTitle>
        <AppSheetDescription>Rohan will see that you read his report.</AppSheetDescription>
        <PredictButton block>Mark as reviewed</PredictButton>
      </AppSheet>
    </div>
  )
}
