"use client"

import { ChatAiMessage, ChatCard, ChatText } from "@workspace/ui/predict/app/chat"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

export function ChatCardDemo() {
  return (
    <div className="flex w-[370px] max-w-full flex-col rounded-[32px] bg-tint p-3 font-app text-foreground">
      <ChatAiMessage>
        <ChatText>A walk after dinner helps your sugar settle before bed.</ChatText>
        <ChatCard>
          <p className="text-[13px] font-medium text-brand dark:text-primary">Your next step</p>
          <p className="text-[17px] font-medium">Walk 15 minutes after dinner</p>
          <PredictButton size="sm">Add to my plan</PredictButton>
        </ChatCard>
        <ChatText tone="muted">You can change this later in Plans.</ChatText>
      </ChatAiMessage>
    </div>
  )
}
