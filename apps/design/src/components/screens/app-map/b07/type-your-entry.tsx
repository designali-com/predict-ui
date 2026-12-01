"use client"

import { AppField, AppFieldLabel, AppInput } from "@workspace/ui/predict/app"

import { GoodToKnow, PageAction, PlainPage } from "./parts"

export const title = "Type your entry"

// Figma 915:979: Type your entry, plain words are fine. The Entry field
// ("Two eggs and toast"), a note, and Log.
export default function TypeYourEntry() {
  return (
    <PlainPage title="Type your entry" lead="Plain words are fine." back>
      <AppField className="flex w-full flex-col gap-1.5">
        <AppFieldLabel className="text-[13px] leading-none font-medium text-subtle">Entry</AppFieldLabel>
        <AppInput
          placeholder="Two eggs and toast"
          className="h-auto rounded-[16px] border-[#dadada] bg-tint p-4 text-base placeholder:text-subtle"
        />
      </AppField>
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PageAction>Log</PageAction>
    </PlainPage>
  )
}
