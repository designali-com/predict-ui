"use client"

import * as React from "react"
import { MessageCirclePlusIcon, MicIcon } from "lucide-react"

import { ChatSuggestion, ChatTopBar, PredictButton } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { AiBackdrop, AiDock, AiOrb, TemporaryChatButton } from "./parts"

export const title = "1 AI home"

// Figma 968:2828: Ask PREDICT at rest. The orb, three questions picked from
// what changed this week, Chat or Voice, and a field to log food.
const SUGGESTIONS = [
  { title: "Why was my sleep short?", description: "7 h 40 m, 40 min under your usual" },
  { title: "How is my recovery?", description: "HRV (SDNN) 62 ms, last night" },
  { title: "What changed in my report?", description: "Vitamin D 18 to 31 ng/mL, your 12 Nov report" },
]

export default function AiHome() {
  return (
    <Screen>
      <AiBackdrop />
      <ChatTopBar className="absolute inset-x-0 top-0" end={<TemporaryChatButton />} />
      <AiOrb y={213} width={236} height={203} markWidth={33} />

      <div className="absolute inset-x-0 top-[326px] flex flex-col items-center gap-0.5 text-center">
        <h1 className="text-[26px] leading-[34px] font-medium text-foreground">Ask about your body</h1>
        <p className="text-sm leading-[18px] text-foreground/60">Picked from what changed this week</p>
      </div>

      <div className="absolute top-[402px] left-7 flex w-[346px] flex-col gap-1.5">
        {SUGGESTIONS.map((s) => (
          <ChatSuggestion
            key={s.title}
            title={s.title}
            description={s.description}
            className="rounded-[32px] bg-lavender/64 shadow-none"
          />
        ))}
      </div>

      <div className="absolute top-[632px] left-1/2 flex w-[260px] -translate-x-1/2 gap-2">
        <PredictButton className="w-[127px] bg-brand/80">
          Chat
          <MessageCirclePlusIcon className="size-[18px]" strokeWidth={1.2} />
        </PredictButton>
        <PredictButton variant="soft" className="w-[125px]">
          Voice
          <MicIcon className="size-[18px]" strokeWidth={1.2} />
        </PredictButton>
      </div>

      <button
        type="button"
        className="absolute top-[691px] left-[71px] flex h-12 w-[260px] items-center justify-center rounded-full bg-background text-sm leading-5 text-foreground/40 shadow-[inset_0_-1px_8px_rgb(0_0_0/0.1)] outline-none focus-visible:ring-2 focus-visible:ring-brand/40 dark:shadow-[inset_0_-1px_8px_rgb(255_255_255/0.12)]"
      >
        Log your food
      </button>

      <AiDock />
    </Screen>
  )
}
