"use client"

import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { DesktopShell, InfoCard, PageHeading, TwoColumn } from "./parts"

export const title = "Quick log / Mood"

// Figma 903:14738: pick a mood (great, okay, low) and save it.
const moods = [
  { title: "Great", text: "Energised and calm." },
  { title: "Okay", text: "Fine, nothing special." },
  { title: "Low", text: "Tired or flat." },
]

export default function QuickLogMood() {
  const [picked, setPicked] = React.useState<string | null>(null)
  return (
    <DesktopShell>
      <PageHeading title="How do you feel?" lead="Pick one." />
      <TwoColumn>
        <div role="radiogroup" aria-label="Mood" className="flex w-full flex-col gap-5">
          {moods.map((mood) => (
            <InfoCard
              key={mood.title}
              role="radio"
              tabIndex={0}
              aria-checked={picked === mood.title}
              onClick={() => setPicked(mood.title)}
              onKeyDown={(event) => {
                if (event.key === " " || event.key === "Enter") {
                  event.preventDefault()
                  setPicked(mood.title)
                }
              }}
              title={mood.title}
              text={mood.text}
              className={cn(
                "cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
                picked === mood.title && "ring-2 ring-brand dark:ring-primary"
              )}
            />
          ))}
        </div>
        <PredictButton>Save</PredictButton>
      </TwoColumn>
    </DesktopShell>
  )
}
