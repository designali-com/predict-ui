"use client"

import * as React from "react"
import { Utensils } from "lucide-react"

import { Screen } from "../../screen"
import {
  FoodInput,
  FridaySheet,
  LogPod,
  PodAction,
  PodHeader,
  PodPill,
  QuickLogDock,
  TodayHero,
  WEEK_FRI,
} from "./parts"

export const title = "Food card on a past day"

const usual = ["Dal, rice, curd", "Tea with milk"]

// Figma 1101:9175: the food card over Friday 20 November, saved as added later, with the usual lunch.
export default function FoodCardOnAPastDay() {
  const [meal, setMeal] = React.useState<string | null>(null)
  return (
    <Screen>
      <TodayHero body={false} days={WEEK_FRI} largeDay />
      <FridaySheet />
      <LogPod tone="light" aria-label="Log food" className="bottom-[91px] p-[30px]">
        <PodHeader icon={Utensils} title="Food" />
        <p className="w-[241px] self-center text-[15px] leading-[1.25] font-medium">
          Friday, 20 November. Saved as added later.
        </p>
        <FoodInput key={meal ?? ""} defaultValue={meal ?? undefined} />
        <p className="self-center text-[13px] leading-[1.25] font-medium">Your usual lunch</p>
        <div className="flex justify-center gap-2">
          {usual.map((item) => (
            <PodPill
              key={item}
              aria-pressed={meal === item}
              onClick={() => setMeal(item)}
              className="px-3.5 py-[13px] text-sm aria-pressed:bg-lavender aria-pressed:text-brand"
            >
              {item}
            </PodPill>
          ))}
        </div>
        <PodAction>Add to Fri 20 Nov</PodAction>
      </LogPod>
      <QuickLogDock tone="lavender" logOpen />
    </Screen>
  )
}
