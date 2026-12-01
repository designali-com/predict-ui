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

export const title = "Asked from a metric"

// Figma 1222:48395: asked from the resting heart rate page. 58 bpm is in the
// usual range; the Garmin was not worn, and there is nothing to do.
export default function AskedFromAMetric() {
  const [context, setContext] = React.useState(true)
  return (
    <Screen>
      <ChatScreenChrome title="Resting heart rate">
        <AiThread>
          {context ? (
            <ChatContextChip label="From metrics: resting heart rate" onRemove={() => setContext(false)} />
          ) : null}
          <ChatUserMessage time="2:10 pm">Is 58 okay for me?</ChatUserMessage>
          <ChatSources className="flex w-full flex-col gap-4">
            <ChatAiMessage>
              <ChatText>58 bpm last night, in your usual range so far, 55 to 62.</ChatText>
              <ChatSourcesTrigger>Apple Watch, last night</ChatSourcesTrigger>
              <ChatText tone="muted">
                Garmin Forerunner. Not worn last night.
                <br />
                21 of 28 nights. Nothing to do.
              </ChatText>
            </ChatAiMessage>
            <SourcesPanel
              rows={[{ icon: <WatchIcon size={20} strokeWidth={1.2} />, title: "Resting heart rate", source: "Apple Watch" }]}
            />
          </ChatSources>
        </AiThread>
      </ChatScreenChrome>
    </Screen>
  )
}
