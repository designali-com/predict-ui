"use client"

import * as React from "react"
import { FileTextIcon } from "lucide-react"

import {
  ChatAiMessage,
  ChatSources,
  ChatSourcesTrigger,
  ChatText,
  ChatUserMessage,
} from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { AiThread, ChatScreenChrome, NextStepCard, SourcesPanel } from "./parts"

export const title = "Asked from Twin"

// Figma 1222:48202: a question asked from Twin about vitamin D. The value in
// the lab's range, what can move it, the report as the source, and two next
// steps: ask the clinician, or a retest reminder.
export default function AskedFromTwin() {
  return (
    <Screen>
      <ChatScreenChrome title="Vitamin D">
        <AiThread>
          <ChatUserMessage time="2:10 pm">What changed in my vitamin D?</ChatUserMessage>
          <ChatSources className="flex w-full flex-col gap-4">
            <ChatAiMessage>
              <ChatText>
                31 ng/mL in your 12 Nov report, in your lab&apos;s range 30 to 100, near the low limit. It was 18 in
                Jun 2026.
              </ChatText>
              <ChatText>
                Sunlight, supplements and which lab ran it can move it. Do not start or stop anything because of one
                number. Ask first.
              </ChatText>
              <ChatSourcesTrigger>Your 12 Nov report</ChatSourcesTrigger>
              <NextStepCard
                actions={[
                  { label: "Ask Dr. Mehta about LDL, Thu 3 Dec", primary: true },
                  { label: "Retest Vitamin D in March, remind me" },
                ]}
              />
            </ChatAiMessage>
            <SourcesPanel
              rows={[{ icon: <FileTextIcon size={20} strokeWidth={1.2} />, title: "Vitamin D", source: "12 Nov report" }]}
            />
          </ChatSources>
        </AiThread>
      </ChatScreenChrome>
    </Screen>
  )
}
