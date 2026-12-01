"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"
import { cn } from "@workspace/ui/lib/utils"

import { Screen } from "../../screen"
import { TwinCard, TwinPage } from "./parts"
import { ReviewCard } from "./review-card"

export const title = "Fix the unit"

// Figma 1211:10366: fixing ferritin's unit over Review your report. Pick what
// the page says (ng/mL or µg/L, pmol/L, Not printed) and Save unit.

const UNITS = ["ng/mL or µg/L", "pmol/L", "Not printed"]

export default function FixTheUnit() {
  const [unit, setUnit] = React.useState<string | null>(null)
  return (
    <Screen>
      <TwinPage>
        <ReviewCard />
      </TwinPage>
      <TwinCard
        role="dialog"
        aria-label="Ferritin, 88: which unit?"
        className="absolute top-[381px] left-[28px] z-40 bg-background/70 backdrop-blur-xl dark:bg-background/80"
      >
        <h2 className="text-[21px] leading-[1.25] text-foreground">Ferritin, 88: which unit?</h2>
        <p className="text-sm leading-[1.25] text-subtle">
          Pick what the page says. ng/mL and µg/L are the same number. If none is printed, ferritin waits.
        </p>
        <div role="radiogroup" aria-label="Unit" className="flex w-full flex-col gap-[17px]">
          {UNITS.map((option) => {
            const selected = unit === option
            return (
              <button
                key={option}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setUnit(option)}
                className={cn(
                  "flex w-full items-center justify-between rounded-[24px] border bg-lavender px-[18px] py-[15px] text-start text-[17px] leading-[1.2] font-medium text-foreground outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/40",
                  selected ? "border-brand dark:border-primary" : "border-lavender"
                )}
              >
                {option}
                {selected ? <Check className="size-5 text-brand dark:text-primary" strokeWidth={1.75} /> : null}
              </button>
            )
          })}
        </div>
        <PredictButton block disabled={unit === null}>
          Save unit
        </PredictButton>
      </TwinCard>
    </Screen>
  )
}
