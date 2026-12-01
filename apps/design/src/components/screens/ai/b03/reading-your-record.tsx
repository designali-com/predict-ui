import { ChatAiMessage, ChatUserMessage, PredictButton } from "@workspace/ui/predict/app"

import { AiScreen, AiThreadHeader } from "./parts"

export const title = "Reading your record"

// Figma 1228:51497: after the question is sent, the AI says what it is reading ("your sleep and HRV") with a Stop button.
export default function ReadingYourRecord() {
  return (
    <AiScreen>
      <AiThreadHeader title="Sleep last night" />
      <div className="mt-[23px] flex flex-col gap-4">
        <ChatUserMessage time="2:10 pm">Why was my sleep short?</ChatUserMessage>
        <ChatAiMessage>
          <p role="status" aria-live="polite" className="animate-pulse text-base leading-[21px] text-foreground/70">
            Reading your sleep and HRV
          </p>
          <PredictButton variant="soft" className="w-[110px] text-[15px]">
            Stop
          </PredictButton>
        </ChatAiMessage>
      </div>
    </AiScreen>
  )
}
