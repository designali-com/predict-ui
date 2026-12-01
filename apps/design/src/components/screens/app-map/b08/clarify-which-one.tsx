"use client"

import * as React from "react"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import { cn } from "@workspace/ui/lib/utils"

import { FlowPage, GoodToKnow, ItemCard } from "./parts"

export const title = "Clarify: which one?"

// Figma 915:1543: Quick log could not tell which drink it was. "Which one?",
// "We were not sure.", Tea with milk and Tea without milk (small cup), the
// note and Pick one.

const OPTIONS = ["Tea with milk", "Tea without milk"]

export default function ClarifyWhichOne() {
  const [picked, setPicked] = React.useState<string | null>(null)
  return (
    <FlowPage title="Which one?" lead="We were not sure.">
      <div role="radiogroup" aria-label="Which one?" className="flex w-full flex-col gap-4">
        {OPTIONS.map((option) => (
          <ItemCard
            key={option}
            role="radio"
            aria-checked={picked === option}
            tabIndex={0}
            onClick={() => setPicked(option)}
            onKeyDown={(event) => {
              if (event.key === " " || event.key === "Enter") {
                event.preventDefault()
                setPicked(option)
              }
            }}
            title={option}
            text="Small cup."
            className={cn(
              "cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
              picked === option && "border-brand dark:border-primary"
            )}
          />
        ))}
      </div>
      <GoodToKnow radius="lg" glow>
        Placeholder content for design review. Values are examples.
      </GoodToKnow>
      <PredictButton block disabled={picked === null}>
        Pick one
      </PredictButton>
    </FlowPage>
  )
}
