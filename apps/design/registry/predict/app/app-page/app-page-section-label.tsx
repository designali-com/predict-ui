"use client"

import { SectionLabel, TextLink } from "@workspace/ui/predict/app/app-page"

export function AppPageSectionLabel() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6 font-app">
      <SectionLabel>Heart</SectionLabel>
      <SectionLabel action="See all">Needs review, 3</SectionLabel>
      <TextLink>Lost access to this number?</TextLink>
    </div>
  )
}
