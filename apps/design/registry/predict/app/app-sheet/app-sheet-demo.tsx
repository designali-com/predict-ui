"use client"

import { AppSheet, AppSheetDescription, AppSheetTitle } from "@workspace/ui/predict/app/app-sheet"
import { ButtonStack, PredictButton } from "@workspace/ui/predict/app/predict-button"

export function AppSheetDemo() {
  return (
    <div className="relative h-[520px] w-[402px] max-w-full overflow-hidden rounded-[35px] bg-lavender/40 font-app text-foreground ring-1 ring-foreground/10">
      <p className="p-8 text-2xl">Care</p>
      <AppSheet aria-label="Book a visit">
        <AppSheetTitle>Book a visit</AppSheetTitle>
        <AppSheetDescription>
          Dr. Mehta can see you on Thursday at 10:30. The visit takes about 20 minutes.
        </AppSheetDescription>
        <ButtonStack className="w-full">
          <PredictButton>Book Thursday</PredictButton>
          <PredictButton variant="ghost">Not now</PredictButton>
        </ButtonStack>
      </AppSheet>
    </div>
  )
}
