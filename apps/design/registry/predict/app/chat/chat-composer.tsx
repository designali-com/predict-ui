"use client"

import { ChatComposer } from "@workspace/ui/predict/app/chat"

export function ChatComposerDemo() {
  return (
    <div className="w-[380px] max-w-full rounded-[32px] bg-tint p-3 font-app">
      <ChatComposer placeholder="Ask about your sleep" />
    </div>
  )
}
