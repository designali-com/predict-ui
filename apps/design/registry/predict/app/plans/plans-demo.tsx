"use client"

import {
  MealCard,
  PlanHeader,
  PlanHeaderAction,
  PlanTile,
  PlanTileEyebrow,
  PlanTileText,
  PlanTileTitle,
  PlanWeekStrip,
} from "@workspace/ui/predict/app/plans"

const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

export function PlansDemo() {
  return (
    <div className="flex w-[370px] max-w-full flex-col gap-3 rounded-[40px] bg-background p-5 font-app text-foreground ring-1 ring-foreground/10">
      <PlanHeader
        title="Protein plan"
        description="110 g a day, week 2"
        action={<PlanHeaderAction>Edit</PlanHeaderAction>}
      />
      <PlanWeekStrip days={[true, true, true, false, false, false, false]} labels={dayNames} />
      <PlanTile padding="lg">
        <PlanTileEyebrow>Due now</PlanTileEyebrow>
        <PlanTileTitle>Log lunch</PlanTileTitle>
        <PlanTileText>28 of 110 g so far today</PlanTileText>
      </PlanTile>
      <MealCard meal="Breakfast" detail="Paneer bhurji, about 28 g protein" />
      <MealCard meal="Lunch" detail="Dal, rice and curd, about 24 g" />
    </div>
  )
}
