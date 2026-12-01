"use client"

import { DesktopPage, PrimaryAction, SecondaryAction, TextCard } from "./parts"

export const title = "Today / Mode suggestion"

// Figma 903:10782: "Try Recovery mode?" dialog over a dimmed desktop page. What changes, how long, "Turn on" and "Not now".
export default function TodayModeSuggestion() {
  return (
    <DesktopPage>
      <div aria-hidden className="absolute inset-0 z-30 bg-black" />
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="mode-suggestion-title"
        className="absolute top-1/2 left-1/2 z-40 flex w-[640px] -translate-x-1/2 -translate-y-1/2 flex-col items-start gap-4 rounded-[28px] bg-background p-8 text-foreground"
      >
        <h2 id="mode-suggestion-title" className="text-[28px] leading-none font-medium">
          Try Recovery mode?
        </h2>
        <p className="text-base leading-[22px] text-subtle">Your HRV dipped two nights in a row.</p>
        <TextCard title="What changes">Lighter targets and calmer reminders.</TextCard>
        <TextCard title="How long">Until your next steady night.</TextCard>
        <div className="flex items-start gap-3">
          <PrimaryAction>Turn on</PrimaryAction>
          <SecondaryAction>Not now</SecondaryAction>
        </div>
      </section>
    </DesktopPage>
  )
}
