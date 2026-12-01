"use client"

import * as React from "react"
import { Camera, Mic, Utensils } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"

import { CardAction, LogCard, LogCardHeader, TodayScene } from "./parts"

export const title = "3 Food card"

const USUAL = ["Dal, rice, curd", "Tea with milk"]

// Figma 939:1240: the pod turned into the Food card: what you had, your usual at this hour, Save.
export default function FoodCard() {
  const [meal, setMeal] = React.useState("")
  const inputId = React.useId()
  return (
    <TodayScene today="soft" ask="card">
      <LogCard label="Log food">
        <LogCardHeader icon={Utensils} title="Food" />
        <div className="flex h-[50px] w-full items-center gap-2.5 rounded-full border border-white/22 bg-white/14 pr-[18px] pl-3.5">
          <label htmlFor={inputId} className="sr-only">
            What did you have?
          </label>
          <input
            id={inputId}
            value={meal}
            onChange={(event) => setMeal(event.target.value)}
            placeholder="What did you have?"
            className="min-w-0 flex-1 bg-transparent text-[15px] leading-[1.25] text-white outline-none placeholder:text-white"
          />
          <button type="button" aria-label="Say it" className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white/60">
            <Mic aria-hidden="true" className="size-5" strokeWidth={1.75} />
          </button>
          <button type="button" aria-label="Take a photo" className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white/60">
            <Camera aria-hidden="true" className="size-5" strokeWidth={1.75} />
          </button>
        </div>
        <p className="text-[13px] leading-[1.25] font-medium">Your usual at this hour</p>
        <div className="flex gap-2">
          {USUAL.map((item) => (
            <button type="button"
              key={item}
              aria-pressed={meal === item}
              onClick={() => setMeal(item)}
              className={cn(
                "rounded-full border border-white/30 bg-white/14 px-3.5 py-[13px] text-sm leading-[1.25] whitespace-nowrap text-white outline-none transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white/60",
                "aria-pressed:border-lavender aria-pressed:bg-lavender aria-pressed:text-brand"
              )}
            >
              {item}
            </button>
          ))}
        </div>
        <CardAction>Save</CardAction>
      </LogCard>
    </TodayScene>
  )
}
