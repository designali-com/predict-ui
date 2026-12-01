import { ChatAiMessage, ChatSources, ChatSourcesTrigger, ChatText, ChatUserMessage, PredictButton } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { AiThread, ChatScreenChrome } from "../b01/parts"
import { DoctorCard, NextVisit } from "./parts"

export const title = "Worrying answer (assumed)"

// Figma 1228:50742: LDL is above the lab's limit; Predict states the number, won't interpret it and points to Dr. Mehta's next visit.
export default function WorryingAnswerAssumed() {
  return (
    <Screen>
      <ChatScreenChrome title="LDL">
        <AiThread>
          <ChatUserMessage time="10:40 am">Is my LDL okay?</ChatUserMessage>
          <ChatAiMessage>
            <ChatText>
              102 mg/dL in your 12 Nov report, above the limit your lab prints. I can&apos;t tell you what it means for you. Dr. Mehta can.
            </ChatText>
            <ChatSources>
              <ChatSourcesTrigger>Your 12 Nov report</ChatSourcesTrigger>
            </ChatSources>
            <DoctorCard>
              <NextVisit />
              <PredictButton block className="px-2 text-sm">
                Ask Dr. Mehta about LDL, Thu 3 Dec
              </PredictButton>
            </DoctorCard>
          </ChatAiMessage>
        </AiThread>
      </ChatScreenChrome>
    </Screen>
  )
}
