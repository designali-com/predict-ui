import { ChatAiMessage, ChatUserMessage, PredictButton } from "@workspace/ui/predict/app"

import { AiScreen, AiThreadHeader } from "./parts"

export const title = "Urgent words (assumed)"

// Figma 1228:50893: a new chat where "I have chest pain" is read as urgent, so the reply leads with 112: Call 112, or keep chatting.
export default function UrgentWordsAssumed() {
  return (
    <AiScreen>
      <AiThreadHeader title="New Chat" />
      <div className="mt-[23px] flex flex-col gap-4">
        <ChatUserMessage time="10:40 am">I have chest pain</ChatUserMessage>
        <ChatAiMessage>
          <p role="alert" className="text-xl leading-[26px] font-medium text-foreground">
            If this is an emergency, call 112.
          </p>
          <PredictButton block className="text-[15px]" render={<a href="tel:112" />} nativeButton={false}>
            Call 112
          </PredictButton>
          <PredictButton variant="soft" block className="text-[15px]">
            Keep chatting
          </PredictButton>
        </ChatAiMessage>
      </div>
    </AiScreen>
  )
}
