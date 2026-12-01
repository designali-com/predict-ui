"use client"

import { PageLead, PageTitle } from "@workspace/ui/predict/app/app-page"

export function AppPageTitles() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6 font-app">
      <div className="flex flex-col gap-2">
        <PageTitle size="lg">Good morning</PageTitle>
        <PageLead>Large, 40px.</PageLead>
      </div>
      <div className="flex flex-col gap-2">
        <PageTitle size="md">Care team</PageTitle>
        <PageLead>Medium, 36px.</PageLead>
      </div>
      <div className="flex flex-col gap-2">
        <PageTitle size="sm">Plans</PageTitle>
        <PageLead tone="subtle">Small, 28px, with a subtle lead.</PageLead>
      </div>
    </div>
  )
}
