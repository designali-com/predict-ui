"use client"

import * as React from "react"
import { NotebookPenIcon, WatchIcon } from "lucide-react"

import {
  ChatAiMessage,
  ChatSources,
  ChatSourcesTrigger,
  ChatText,
  ChatUserMessage,
  PredictButton,
} from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { AiThread, ChatScreenChrome, ReplyCard, ReplyCardLabel, SourcesPanel } from "./parts"

export const title = "4 Log from the chat"

// Figma 1222:48052: logging from the chat. "I did 45 min of strength
// yesterday" is saved to Tue 24 Nov with Undo and Edit, and the answer says it
// changes nothing yet.
export default function LogFromTheChat() {
  const [undone, setUndone] = React.useState(false)
  return (
    <Screen>
      <ChatScreenChrome title="Sleep last night">
        <AiThread>
          <ChatUserMessage time="2:12 pm">I did 45 min of strength yesterday</ChatUserMessage>
          <ChatSources className="flex w-full flex-col gap-4">
            <ChatAiMessage>
              <ReplyCard>
                <ReplyCardLabel className="text-foreground/60">
                  {undone ? "Removed from Tue 24 Nov" : "Saved to Tue 24 Nov, added later"}
                </ReplyCardLabel>
                <p className="w-full text-lg leading-[23px] font-medium text-foreground">Strength, 45 min</p>
                <div className="flex w-full gap-2.5">
                  <PredictButton variant="soft" size="lg" className="flex-1 text-[15px]" onClick={() => setUndone((u) => !u)}>
                    {undone ? "Redo" : "Undo"}
                  </PredictButton>
                  <PredictButton variant="soft" size="lg" className="flex-1 text-[15px]" disabled={undone}>
                    Edit
                  </PredictButton>
                </div>
              </ReplyCard>
              <ChatText>Added. It does not change the answer: one session gives nothing to compare.</ChatText>
              <ChatSourcesTrigger>Apple Watch and your log</ChatSourcesTrigger>
            </ChatAiMessage>
            <SourcesPanel
              rows={[
                { icon: <WatchIcon size={20} strokeWidth={1.2} />, title: "Sleep", source: "Apple Watch" },
                { icon: <NotebookPenIcon size={20} strokeWidth={1.2} />, title: "Strength, 45 min", source: "Your log" },
              ]}
            />
          </ChatSources>
        </AiThread>
      </ChatScreenChrome>
    </Screen>
  )
}
