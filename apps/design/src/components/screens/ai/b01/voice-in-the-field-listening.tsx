"use client"

import * as React from "react"
import { WatchIcon } from "lucide-react"

import {
  ChatAiMessage,
  ChatSources,
  ChatSourcesTrigger,
  ChatText,
  ChatUserMessage,
  GlassSurfaceCard,
  PredictButton,
} from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { AiOrb, AiThread, ChatScreenChrome, SourcesPanel } from "./parts"

export const title = "Voice in the field, listening"

// Figma 1222:48799: speaking from the chat's microphone. A glass card over the
// thread shows "Listening", the words so far, Stop and Cancel.
export default function VoiceInTheFieldListening() {
  const [open, setOpen] = React.useState(true)
  return (
    <Screen>
      <ChatScreenChrome title="Sleep last night">
        <AiThread>
          <ChatUserMessage time="2:10 pm">Why was my sleep short?</ChatUserMessage>
          <ChatSources className="flex w-full flex-col gap-4">
            <ChatAiMessage>
              <ChatText>
                7 h 40 m asleep last night, 40 min under your usual. HRV (SDNN) was 62 ms. I can&apos;t tell why
                from this.
              </ChatText>
              <ChatSourcesTrigger>Apple Watch, last night</ChatSourcesTrigger>
            </ChatAiMessage>
            <SourcesPanel
              rows={[
                { icon: <WatchIcon size={20} strokeWidth={1.2} />, title: "Sleep", source: "Apple Watch" },
                { icon: <WatchIcon size={20} strokeWidth={1.2} />, title: "HRV (SDNN)", source: "Apple Watch" },
              ]}
            />
          </ChatSources>
        </AiThread>

        {open ? (
          <GlassSurfaceCard
            role="dialog"
            aria-label="Listening"
            className="absolute top-[523px] left-[29px] z-30 w-[345px] gap-3 rounded-[32px] bg-lavender/20 p-6 shadow-surface"
          >
            <div className="flex items-center gap-3">
              <span className="relative size-12 shrink-0">
                <AiOrb x={24} y={21} width={48} height={42} markWidth={7} flipped />
              </span>
              <p role="status" className="text-base leading-[21px] font-medium text-foreground">
                Listening
              </p>
            </div>
            <p aria-live="polite" className="text-[22px] leading-[29px] font-medium text-foreground">
              How did I sleep on the nights
            </p>
            <div className="flex gap-2.5">
              <PredictButton className="flex-1 bg-brand/80 text-[15px]" onClick={() => setOpen(false)}>
                Stop
              </PredictButton>
              <PredictButton variant="soft" className="flex-1 text-[15px]" onClick={() => setOpen(false)}>
                Cancel
              </PredictButton>
            </div>
          </GlassSurfaceCard>
        ) : null}
      </ChatScreenChrome>
    </Screen>
  )
}
