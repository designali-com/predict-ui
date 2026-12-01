"use client"

import { WatchIcon } from "lucide-react"

import {
  ChatAiMessage,
  ChatLink,
  ChatSourceRow,
  ChatSources,
  ChatSourcesPanel,
  ChatSourcesTrigger,
  ChatText,
  ChatThreadHeader,
  ChatUserMessage,
} from "@workspace/ui/predict/app/chat"

export function ChatDemo() {
  return (
    <div className="flex w-[370px] max-w-full flex-col gap-5 rounded-[32px] bg-tint p-3 font-app text-foreground">
      <ChatThreadHeader title="Sleep last night" />
      <ChatUserMessage time="7:42 am">Why did I sleep so badly?</ChatUserMessage>
      <ChatAiMessage>
        <ChatText>
          You fell asleep 50 minutes later than usual, and you woke twice after 3 am. Late screens and a late
          meal are the likely reasons.
        </ChatText>
        <ChatSources className="flex w-full flex-col items-start gap-2">
          <ChatSourcesTrigger>Apple Watch, last night</ChatSourcesTrigger>
          <ChatSourcesPanel>
            <ChatSourceRow icon={<WatchIcon size={20} strokeWidth={1.5} />} title="Time asleep" source="Apple Watch" />
            <ChatSourceRow icon={<WatchIcon size={20} strokeWidth={1.5} />} title="Heart rate" source="Apple Watch" />
            <ChatText tone="muted" className="px-2 py-1">
              Fairly sure. Two nights of data.
            </ChatText>
          </ChatSourcesPanel>
        </ChatSources>
        <ChatLink>Keep this question open</ChatLink>
      </ChatAiMessage>
    </div>
  )
}
