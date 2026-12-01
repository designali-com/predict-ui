"use client"

import { DesktopPage, GoodToKnow, PrimaryAction, SplitLayout, TextCard } from "./parts"

export const title = "Plans / Nutrition today"

// Figma 903:11927: today's meals on desktop. Breakfast, lunch and snack cards with their protein, a "Log a meal" action and a note.
export default function PlansNutritionToday() {
  return (
    <DesktopPage>
      <SplitLayout
        title="Nutrition today"
        lead="Protein 82 of 110 g."
        side={<GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>}
      >
        <TextCard title="Breakfast">Paneer bhurji, 28 g protein</TextCard>
        <TextCard title="Lunch">Dal, rice, curd, 31 g protein</TextCard>
        <TextCard title="Snack">Add 20 g protein</TextCard>
        <PrimaryAction>Log a meal</PrimaryAction>
      </SplitLayout>
    </DesktopPage>
  )
}
