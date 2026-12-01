"use client"

import * as React from "react"

import { PlanHeader, PlanHeaderAction } from "@workspace/ui/predict/app/plans"

import { DarkToast, PlanCard, PlanRows, PlansPage } from "./parts"

export const title = "Ended, with Undo"

// Figma 1278:59097: Plans right after ending Nutrition: 3 plans, 1 due today, and the
// toast "Nutrition plan ended" with Undo.

export default function EndedWithUndo() {
  const [ended, setEnded] = React.useState(true)
  return (
    <PlansPage
      overlay={
        ended ? (
          <DarkToast
            title="Nutrition plan ended"
            description="Your meals stay in your record"
            action="Undo"
            onAction={() => setEnded(false)}
            className="absolute top-[682px] left-6 w-[354px]"
          />
        ) : null
      }
    >
      <PlanCard className="gap-3">
        <PlanHeader
          title="Plans"
          description={ended ? "3 plans, 1 due today" : "4 plans, 2 due today"}
          action={<PlanHeaderAction>Add a plan</PlanHeaderAction>}
        />
        <PlanRows
          className="gap-0"
          plans={
            ended
              ? ["ldl", "exercise", "retest", "glp1", "vitaminD", "magnesium", "modes"]
              : ["ldl", "exercise", "retest", "nutrition", "glp1", "vitaminD", "magnesium", "modes"]
          }
        />
      </PlanCard>
    </PlansPage>
  )
}
