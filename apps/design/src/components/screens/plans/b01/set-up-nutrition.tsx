"use client"

import * as React from "react"
import { Minus, Plus } from "lucide-react"

import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupText,
} from "@workspace/ui/components/liquid-glass/glass-button-group"

import { FieldText, SetupPage, SetupSelect } from "./parts"

export const title = "Set up nutrition"

const GOALS = [
  { value: "muscle", label: <FieldText value="Build muscle" hint="from your profile" /> },
  { value: "weight", label: <FieldText value="Lose weight" /> },
  { value: "steady", label: <FieldText value="Eat steady" /> },
]

const DIETS = [
  { value: "vegetarian", label: <FieldText value="Vegetarian" hint="from your profile" /> },
  { value: "eggetarian", label: <FieldText value="Eggetarian" /> },
  { value: "vegan", label: <FieldText value="Vegan" /> },
  { value: "any", label: <FieldText value="Eats everything" /> },
]

// Figma 1278:57276: Set up nutrition, the goal and diet filled in from the profile, meals a day to change, then Create plan.
export default function SetUpNutrition() {
  const [meals, setMeals] = React.useState(4)
  return (
    <SetupPage
      title="Set up nutrition"
      lead="Filled in for you. Change what is wrong."
      note="Predict’s draft, until a clinician approves a plan."
      action="Create plan"
    >
      <SetupSelect label="Goal" options={GOALS} defaultValue="muscle" />
      <SetupSelect label="Diet" options={DIETS} defaultValue="vegetarian" />
      <GlassButtonGroup
        size="lg"
        aria-label="Meals a day"
        className="h-12 w-[290px] justify-between border border-black/10 font-normal dark:border-white/15 dark:bg-white/10 dark:text-white"
      >
        <GlassButtonGroupItem aria-label="Fewer meals" disabled={meals <= 1} onClick={() => setMeals((n) => n - 1)}>
          <Minus />
        </GlassButtonGroupItem>
        <GlassButtonGroupText className="text-sm font-normal text-foreground opacity-100" aria-live="polite">
          {meals} meals a day
        </GlassButtonGroupText>
        <GlassButtonGroupItem aria-label="More meals" disabled={meals >= 8} onClick={() => setMeals((n) => n + 1)}>
          <Plus />
        </GlassButtonGroupItem>
      </GlassButtonGroup>
    </SetupPage>
  )
}
