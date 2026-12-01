import { MessageCirclePlus, Mic } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { AgeChips, TodayPanel, TodayScreen, TrendsCard } from "./parts"

export const title = "iPhone 18 Pro - 205"

// Figma 905:24333: Today with Ask PREDICT open: a glass card over the body with
// Chat and Voice, and "Log your food" under them.
export default function IPhone18Pro205() {
  return (
    <TodayScreen body dock="ask">
      <AgeChips />
      <TrendsCard />

      <TodayPanel className="top-[632px] left-[47px] h-[156px] w-[308px] items-center justify-between rounded-[32px] p-6">
        <div className="flex w-[260px] items-center justify-between">
          <PredictButton className="w-[127px]">
            Chat
            <MessageCirclePlus className="size-[18px]" strokeWidth={1.75} />
          </PredictButton>
          <PredictButton variant="soft" className="w-[125px]">
            Voice
            <Mic className="size-[18px]" strokeWidth={1.75} />
          </PredictButton>
        </div>
        <PredictButton variant="on-dark" className="w-[260px] border-white/20 bg-transparent text-sm leading-5">
          Log your food
        </PredictButton>
      </TodayPanel>
    </TodayScreen>
  )
}
