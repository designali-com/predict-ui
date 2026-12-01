"use client"

import {
  BackButton,
  PageLead,
  PageTitle,
  StatusBar,
  TopBar,
  VioletBackdrop,
} from "@workspace/ui/predict/app/app-page"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

export function AppPageDemo() {
  return (
    <div className="relative isolate h-[520px] w-[402px] max-w-full overflow-hidden rounded-[40px] bg-background font-app">
      <VioletBackdrop variant="fade" />
      <StatusBar />
      <TopBar start={<BackButton />} end={<PredictButton size="sm">Ask AI</PredictButton>} />
      <div className="flex flex-col gap-3 px-6 pt-8">
        <PageTitle>Your blood test</PageTitle>
        <PageLead tone="subtle">Results usually arrive in two to three days.</PageLead>
      </div>
    </div>
  )
}
