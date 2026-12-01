"use client"

import * as React from "react"
import { WatchIcon } from "lucide-react"

import {
  ChatAiMessage,
  ChatContextChip,
  ChatLink,
  ChatSources,
  ChatSourcesTrigger,
  ChatText,
  ChatUserMessage,
} from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { AiThread, ChatScreenChrome, NextStepCard, SourcesPanel } from "./parts"

export const title = "2 Answer"

// Figma 968:2944: the answer to "Why was my sleep short?", asked from the
// daily brief. Numbers, where they came from (closed), the next step and a
// link to keep the question open.
export default function Answer() {
  const [context, setContext] = React.useState(true)
  return (
    <Screen>
      <ChatScreenChrome title="Sleep last night">
        <AiThread>
          {context ? <ChatContextChip label="From Today: daily brief" onRemove={() => setContext(false)} /> : null}
          <ChatUserMessage time="2:10 pm">Why was my sleep short?</ChatUserMessage>
          <ChatSources className="flex w-full flex-col gap-4">
            <ChatAiMessage>
              <ChatText>
                7 h 40 m asleep last night, 40 min under your usual. HRV (SDNN) was 62 ms. I can&apos;t tell why
                from this.
              </ChatText>
              <ChatSourcesTrigger>Apple Watch, last night</ChatSourcesTrigger>
              <ChatText tone="muted">21 of 28 nights, so this is your usual so far.</ChatText>
              <NextStepCard actions={[{ label: "Ask Dr. Mehta about LDL, Thu 3 Dec", primary: true }]} />
              <ChatLink>Keep this question open</ChatLink>
            </ChatAiMessage>
            <SourcesPanel
              rows={[
                { icon: <WatchIcon size={20} strokeWidth={1.2} />, title: "Sleep", source: "Apple Watch" },
                { icon: <WatchIcon size={20} strokeWidth={1.2} />, title: "HRV (SDNN)", source: "Apple Watch" },
              ]}
            />
          </ChatSources>
        </AiThread>
      </ChatScreenChrome>
    </Screen>
  )
}
