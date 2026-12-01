"use client"

import { PlusIcon } from "lucide-react"

import { ChatIconButton, ChatModeSwitch, ChatTopBar } from "@workspace/ui/predict/app/chat"

export function ChatTopBarDemo() {
  return (
    <div className="w-[402px] max-w-full overflow-hidden rounded-[35px] bg-background pb-6 font-app text-foreground ring-1 ring-foreground/10">
      <ChatTopBar
        center={<ChatModeSwitch />}
        end={
          <ChatIconButton aria-label="New chat">
            <PlusIcon size={20} strokeWidth={1} absoluteStrokeWidth />
          </ChatIconButton>
        }
      />
    </div>
  )
}
