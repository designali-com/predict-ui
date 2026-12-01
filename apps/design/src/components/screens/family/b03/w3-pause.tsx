"use client"

import * as React from "react"

import { FloatingSheet, PredictButton } from "@workspace/ui/predict/app"
import { cn } from "@workspace/ui/lib/utils"

import { MeeraHome } from "./parts"

export const title = "W3 Pause"

const OPTIONS = [
  { id: "tomorrow", title: "Until tomorrow morning", text: "Sharing comes back by itself.", action: "Pause until tomorrow" },
  { id: "manual", title: "Until I switch it on", text: "Stays off until you say.", action: "Pause until I switch it on" },
] as const

// Figma 1243:55107: Meera pauses sharing. Over her Family home, the sheet
// "Pause sharing?" with two choices (until tomorrow morning, until she
// switches it on), Pause until tomorrow and Keep sharing.
export default function Pause() {
  const [choice, setChoice] = React.useState<(typeof OPTIONS)[number]["id"]>("tomorrow")
  const selected = OPTIONS.find((option) => option.id === choice)!
  return (
    <MeeraHome>
      <FloatingSheet
        scrim={false}
        aria-labelledby="pause-title"
        className="inset-x-0 top-[372px] bottom-[-114px] items-center gap-6 rounded-[40px] px-[30px] pt-5 pb-0"
      >
        <span aria-hidden="true" className="h-[7px] w-[149px] shrink-0 rounded-full bg-brand/50 dark:bg-primary/50" />
        <header className="flex flex-col items-center gap-3 text-center">
          <h2 id="pause-title" className="text-[21px] leading-6">
            Pause sharing?
          </h2>
          <p className="w-[243px] text-[15px] leading-[1.2] text-foreground">Rohan is not told. Rohan sees nothing new.</p>
        </header>
        <div role="radiogroup" aria-label="Pause for" className="flex w-full flex-col gap-3">
          {OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={choice === option.id}
              onClick={() => setChoice(option.id)}
              className={cn(
                "flex w-full flex-col gap-1 rounded-[32px] border bg-lavender p-7 text-start outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/40",
                choice === option.id ? "border-brand/30 dark:border-primary/40" : "border-lavender"
              )}
            >
              <span className="text-[17px] font-medium text-foreground">{option.title}</span>
              <span className="text-[15px] leading-5 text-subtle">{option.text}</span>
            </button>
          ))}
        </div>
        <div className="flex w-[321px] flex-col gap-3">
          <PredictButton block>{selected.action}</PredictButton>
          <PredictButton variant="accent" block className="text-[15px] leading-5">
            Keep sharing
          </PredictButton>
        </div>
      </FloatingSheet>
    </MeeraHome>
  )
}
