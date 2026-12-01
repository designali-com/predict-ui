"use client"

import { Mic } from "lucide-react"
import { AppInput } from "@workspace/ui/predict/app"

import { GoodToKnow, PlainPage } from "./parts"

export const title = "Quick log chat"

// Figma 915:939: Quick log as a chat. "Had 2 rotis and dal for lunch", the
// reply "Logged lunch: about 520 kcal, 24 g protein.", the Log anything box
// with its mic, a note, and the dock.
export default function QuickLogChat() {
  return (
    <PlainPage title="Quick log" dock>
      <div className="flex w-full justify-end">
        <p className="max-w-[282px] rounded-[20px] bg-brand p-3.5 text-[15px] leading-[21px] text-white">
          Had 2 rotis and dal for lunch
        </p>
      </div>
      <div className="flex w-full justify-start">
        <p className="max-w-[282px] rounded-[20px] bg-lavender p-3.5 text-[15px] leading-[21px] text-foreground">
          Logged lunch: about 520 kcal, 24 g protein.
        </p>
      </div>
      <div className="relative w-full">
        <AppInput
          aria-label="Log anything"
          placeholder="Log anything"
          className="h-[50px] border-[#dadada] bg-tint ps-4 pe-12 text-[15px] placeholder:text-subtle"
        />
        <button
          type="button"
          aria-label="Speak"
          className="absolute end-3 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-brand outline-none hover:bg-lavender focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary"
        >
          <Mic className="size-5" />
        </button>
      </div>
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </PlainPage>
  )
}
