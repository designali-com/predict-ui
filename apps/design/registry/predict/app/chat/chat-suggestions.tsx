"use client"

import * as React from "react"

import { ChatContextChip, ChatSuggestion } from "@workspace/ui/predict/app/chat"

export function ChatSuggestions() {
  const [context, setContext] = React.useState(true)
  return (
    <div className="flex w-[370px] max-w-full flex-col gap-2 rounded-[32px] bg-tint p-3 font-app">
      {context ? (
        <ChatContextChip className="self-start" label="From Today: daily brief" onRemove={() => setContext(false)} />
      ) : null}
      <ChatSuggestion title="Why is my HRV low?" description="It dropped 12 ms since Sunday" />
      <ChatSuggestion title="What should I eat tonight?" description="You have 58 g of protein left today" />
      <ChatSuggestion title="Am I sleeping enough?" />
    </div>
  )
}
