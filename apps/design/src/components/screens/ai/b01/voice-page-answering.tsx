"use client"

import * as React from "react"
import { WatchIcon } from "lucide-react"

import { ChatSources, ChatSourcesTrigger } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { AiOrb, SourcesPanel, VoiceScreenChrome, VoiceStatus } from "./parts"

export const title = "Voice page, answering"

// Figma 1222:48577: the voice page while answering. A smaller orb, the answer
// read aloud as text, and where it came from.
export default function VoicePageAnswering() {
  return (
    <Screen>
      <VoiceScreenChrome>
        <AiOrb x={201} y={204} width={199} height={172} markWidth={28} flipped />
        <VoiceStatus label="Answering" top={306} />
        <p className="absolute top-[344px] left-1/2 w-[330px] -translate-x-1/2 text-center text-xl leading-[27px] font-medium text-foreground">
          7 h 40 m asleep last night, 40 min under your usual. HRV (SDNN) was 62 ms. I can&apos;t tell why from this.
        </p>
        <ChatSources className="absolute top-[500px] left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3">
          <ChatSourcesTrigger>Apple Watch, last night</ChatSourcesTrigger>
          <SourcesPanel
            className="bg-background/95"
            rows={[
              { icon: <WatchIcon size={20} strokeWidth={1.2} />, title: "Sleep", source: "Apple Watch" },
              { icon: <WatchIcon size={20} strokeWidth={1.2} />, title: "HRV (SDNN)", source: "Apple Watch" },
            ]}
          />
        </ChatSources>
      </VoiceScreenChrome>
    </Screen>
  )
}
