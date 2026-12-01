import { ChatAiMessage, ChatText, ChatUserMessage, PredictButton } from "@workspace/ui/predict/app"

import { AiScreen, AiThreadHeader } from "./parts"

export const title = "Answer failed"

// Figma 1228:51626: the answer did not arrive; the question is kept and one violet Try again sits under the note.
export default function AnswerFailed() {
  return (
    <AiScreen>
      <AiThreadHeader title="Sleep last night" />
      <div className="mt-[23px] flex flex-col gap-4">
        <ChatUserMessage time="2:10 pm">Why was my sleep short?</ChatUserMessage>
        <ChatAiMessage>
          <ChatText role="alert">The answer did not arrive. Your question is kept here.</ChatText>
          <PredictButton block className="text-[15px]">
            Try again
          </PredictButton>
        </ChatAiMessage>
      </div>
    </AiScreen>
  )
}
