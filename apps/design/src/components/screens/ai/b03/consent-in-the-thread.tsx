"use client"

import * as React from "react"

import { ChatAiMessage, ChatText, ChatUserMessage, PredictButton, ShareSwitch } from "@workspace/ui/predict/app"

import { AiButtonRow, AiGlassCard, AiScreen } from "./parts"

export const title = "Consent in the thread"

// Figma 1228:51225: the first question waits, unsent, while the consent card in the thread says who the message reaches and what goes with it.
const sections = [
  {
    title: "Who your messages reach",
    body: ["Google, on Vertex AI, in India (Mumbai)", "Anthropic's Claude, on Amazon Bedrock, in India (Mumbai)"],
  },
  {
    title: "What goes with a message",
    body: [
      "The message, earlier messages in this chat, and what the question needs from your reports, your wearable data, and your own logs of doses, mood and workouts.",
    ],
  },
  {
    title: "When this is off",
    body: ["Nothing is sent and nothing is answered. Your question stays here. Change it any time in You."],
  },
]

export default function ConsentInTheThread() {
  const [allowed, setAllowed] = React.useState(false)
  return (
    <AiScreen>
      <div className="flex flex-col gap-3">
        <ChatUserMessage time={allowed ? "Ready to send" : "Not sent yet"}>Why was my sleep short?</ChatUserMessage>
        <ChatAiMessage>
          <ChatText>I need your yes first. Until then I send nothing.</ChatText>
        </ChatAiMessage>
        <p className="text-sm leading-[19px] font-medium text-foreground">If this is an emergency, call 112.</p>
        <AiGlassCard className="-ms-px">
          <ShareSwitch
            label="Predict AI can read my record"
            checked={allowed}
            onCheckedChange={setAllowed}
            className="h-11 [&>span:first-child]:text-[15px]"
          />
          {sections.map((section) => (
            <div key={section.title} className="flex flex-col gap-[3px] text-sm leading-[19px] text-foreground">
              <p className="font-medium">{section.title}</p>
              <div className="opacity-75">
                {section.body.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
          ))}
          <AiButtonRow>
            <PredictButton
              disabled={!allowed}
              className="text-[15px] disabled:bg-[#efefef] disabled:text-foreground/70 disabled:opacity-100 dark:disabled:bg-white/10"
              glass={allowed}
            >
              Continue
            </PredictButton>
            <PredictButton variant="soft" className="text-[15px]">
              Not now
            </PredictButton>
          </AiButtonRow>
        </AiGlassCard>
      </div>
    </AiScreen>
  )
}
