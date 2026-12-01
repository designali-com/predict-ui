"use client"

import { MicIcon } from "lucide-react"

import { ChatBubble, GoodToKnow, WhitePage } from "./parts"

export const title = "AI, voice, tablet / AI home"

// Figma 903:4959: Ask Predict. "Why was my sleep short?", the answer about HRV
// and 40 min less sleep, the Ask anything field with the microphone, a note,
// and the five-tab dock with Ask selected.

export default function AiVoiceTabletAiHome() {
  return (
    <WhitePage title="Ask Predict" back={false} dock="ask">
      <ChatBubble>Why was my sleep short?</ChatBubble>
      <ChatBubble>Your HRV dipped and you slept 40 min less than usual.</ChatBubble>
      <div className="flex w-full items-center gap-2.5 rounded-full border border-[#dadada] bg-tint py-1.5 ps-4 pe-1.5 dark:border-white/10">
        <input
          aria-label="Ask anything"
          placeholder="Ask anything"
          className="min-w-0 flex-1 bg-transparent py-2 text-[15px] leading-none text-foreground outline-none placeholder:text-subtle"
        />
        <button
          type="button"
          aria-label="Speak"
          className="flex size-9 shrink-0 items-center justify-center rounded-full text-brand outline-none hover:bg-lavender/60 focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary"
        >
          <MicIcon className="size-5" strokeWidth={1.75} />
        </button>
      </div>
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
