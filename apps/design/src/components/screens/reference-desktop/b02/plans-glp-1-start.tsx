"use client"

import { DesktopField, DesktopPage, GoodToKnow, PrimaryAction, SplitLayout } from "./parts"

export const title = "Plans / GLP-1 start"

// Figma 903:11984: starting GLP-1 support on desktop. Medicine, dose day and start date fields, "Continue", and a note that the doctor decides the dose.
export default function PlansGlp1Start() {
  return (
    <DesktopPage>
      <SplitLayout
        title="Start GLP-1 support"
        lead="Tell us about your treatment."
        side={<GoodToKnow>Your doctor decides your dose. We only help you track.</GoodToKnow>}
      >
        <DesktopField label="Medicine" placeholder="Choose" />
        <DesktopField label="Dose day" placeholder="Sunday" />
        <DesktopField label="Started on" placeholder="DD / MM" inputMode="numeric" />
        <PrimaryAction>Continue</PrimaryAction>
      </SplitLayout>
    </DesktopPage>
  )
}
