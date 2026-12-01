"use client"

import * as React from "react"

import { PlanTile, PlanTileButton, PlanTileText, PlanTileTitle } from "@workspace/ui/predict/app/plans"

const steps = ["Log lunch at the same time", "Plan dinner the day before", "Keep a snack in your bag"]

export function PlansTiles() {
  const [picked, setPicked] = React.useState(steps[0])
  return (
    <div className="flex w-[370px] max-w-full flex-col gap-2 font-app">
      <PlanTile padding="xl">
        <PlanTileTitle tone="brand">110 g is a guide</PlanTileTitle>
        <PlanTileText tone="default">Most days near it is enough. You do not need to hit it exactly.</PlanTileText>
      </PlanTile>
      {steps.map((step) => (
        <PlanTileButton key={step} aria-pressed={picked === step} onClick={() => setPicked(step)}>
          <PlanTileTitle>{step}</PlanTileTitle>
        </PlanTileButton>
      ))}
    </div>
  )
}
