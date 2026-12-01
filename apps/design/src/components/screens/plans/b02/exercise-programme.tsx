"use client"

import * as React from "react"
import { Minus, Plus } from "lucide-react"

import { PlanHeader, PlanTile, PlanTileText, PlanTileTitle } from "@workspace/ui/predict/app/plans"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { PlanCard, PlansPage } from "./parts"

export const title = "Exercise programme"

// Figma 1278:58883: the clinic's exercise programme: squat and row done, plank not ticked,
// an optional 0 to 10 pain score for the plank, and Tick plank.

const EXERCISES = [
  { name: "Squat", detail: "3 x 8. Done" },
  { name: "Row", detail: "3 x 10. Done" },
  { name: "Plank", detail: "3 x 40 s. Not ticked" },
]

function PainStepper() {
  const [score, setScore] = React.useState<number | null>(null)
  const step = (by: number) =>
    setScore((s) => {
      if (s === null) return by > 0 ? 0 : null
      const next = s + by
      return next < 0 ? null : Math.min(10, next)
    })
  return (
    <div
      role="group"
      aria-label="Pain on plank, 0 to 10"
      className="flex h-12 w-full items-center justify-between rounded-full bg-background px-3 shadow-[inset_0_-1px_8px_rgb(0_0_0/0.1)] dark:bg-white/10"
    >
      <button
        type="button"
        aria-label="Less"
        onClick={() => step(-1)}
        disabled={score === null}
        className="flex size-10 items-center justify-center rounded-full text-foreground outline-none hover:bg-tint focus-visible:ring-2 focus-visible:ring-brand/40 disabled:opacity-40"
      >
        <Minus aria-hidden className="size-5" strokeWidth={1.5} />
      </button>
      <span aria-live="polite" className="text-sm leading-5 text-foreground tabular-nums">
        {score === null ? "Not given" : `${score} of 10`}
      </span>
      <button
        type="button"
        aria-label="More"
        onClick={() => step(1)}
        disabled={score === 10}
        className="flex size-10 items-center justify-center rounded-full text-foreground outline-none hover:bg-tint focus-visible:ring-2 focus-visible:ring-brand/40 disabled:opacity-40"
      >
        <Plus aria-hidden className="size-5" strokeWidth={1.5} />
      </button>
    </div>
  )
}

export default function ExerciseProgramme() {
  return (
    <PlansPage>
      <PlanCard className="gap-3">
        <PlanHeader title="Exercise programme" description="From your clinic, Mehta Health. 2 of 3 done this week" />
        <div className="flex flex-col gap-2.5">
          {EXERCISES.map((exercise) => (
            <PlanTile key={exercise.name} padding="md">
              <PlanTileTitle>{exercise.name}</PlanTileTitle>
              <PlanTileText>{exercise.detail}</PlanTileText>
            </PlanTile>
          ))}
          <PlanTile padding="lg" className="gap-2">
            <PlanTileTitle>Pain on plank, if any</PlanTileTitle>
            <PlanTileText>
              Optional. 0 to 10. Your clinic sees it as you wrote it. Predict does not flag any score.
            </PlanTileText>
            <PainStepper />
          </PlanTile>
        </div>
        <PredictButton block>Tick plank</PredictButton>
      </PlanCard>
    </PlansPage>
  )
}
