"use client"

import { PlanTileButton, PlanTileText, PlanTileTitle } from "@workspace/ui/predict/app/plans"

import { NutritionTodayCard, PlanSheet, PlansPage } from "./parts"

export const title = "Plan controls"

// Figma 1278:58746: the More sheet over Nutrition today: Edit plan, Pause or End plan.

const OPTIONS = [
  { title: "Edit plan", text: "Opens Set up nutrition, filled in" },
  { title: "Pause", text: "Nothing is due until you resume" },
  { title: "End plan", text: "Your meals stay in your record" },
]

export default function PlanControls() {
  return (
    <PlansPage
      dock={false}
      overlay={
        <PlanSheet title="Nutrition" top={467}>
          <div className="flex w-full flex-col gap-[15px]">
            {OPTIONS.map((option) => (
              <PlanTileButton key={option.title} padding="lg" className="gap-1">
                <PlanTileTitle>{option.title}</PlanTileTitle>
                <PlanTileText>{option.text}</PlanTileText>
              </PlanTileButton>
            ))}
          </div>
        </PlanSheet>
      }
    >
      <NutritionTodayCard />
    </PlansPage>
  )
}
