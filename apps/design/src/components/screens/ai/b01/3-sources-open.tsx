"use client"

import * as React from "react"
import { WatchIcon } from "lucide-react"

import {
  ChatAiMessage,
  ChatContextChip,
  ChatSources,
  ChatSourcesTrigger,
  ChatText,
  ChatUserMessage,
} from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { AiThread, ChatScreenChrome, SourcesPanel } from "./parts"

export const title = "3 Sources open"

// Figma 968:3090: the same answer with its sources open. Sleep and HRV from
// Apple Watch, when and how well it was worn, and how sure the answer is.
export default function SourcesOpen() {
  const [context, setContext] = React.useState(true)
  return (
    <Screen>
      <ChatScreenChrome title="Sleep last night">
        <AiThread>
          {context ? <ChatContextChip label="From Today: daily brief" onRemove={() => setContext(false)} /> : null}
          <ChatUserMessage time="2:10 pm">Why was my sleep short?</ChatUserMessage>
          <ChatSources defaultOpen className="flex w-full flex-col gap-4">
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
              read="Last night, 11:10 pm to 7:10 am, through Apple Health. Worn all night, 92% of the night."
              verdict="40 min under your usual. 21 of 28 nights, so this is your usual so far."
            />
          </ChatSources>
        </AiThread>
      </ChatScreenChrome>
    </Screen>
  )
}
