import { ChatAiMessage, ChatText, PredictButton } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { AiThread, ChatScreenChrome } from "../b01/parts"
import { DoctorCard, VitaminQuestion } from "./parts"

export const title = "Dr. Mehta replied"

// Figma 1228:50500: Dr. Mehta has replied; Predict says it doesn't read or change the reply and offers to open it.
export default function DrMehtaReplied() {
  return (
    <Screen>
      <ChatScreenChrome title="Vitamin D follow-up">
        <AiThread>
          <VitaminQuestion />
          <ChatAiMessage>
            <ChatText>I can&apos;t advise on doses. Dr. Mehta can.</ChatText>
            <DoctorCard>
              <p className="w-full text-lg leading-[23px] font-medium text-foreground">Dr. Mehta replied</p>
              <ChatText tone="muted">Dr. Mehta&apos;s words stay in your messages. I don&apos;t read or change them.</ChatText>
              <PredictButton block className="text-[15px]">
                Open the reply
              </PredictButton>
            </DoctorCard>
          </ChatAiMessage>
        </AiThread>
      </ChatScreenChrome>
    </Screen>
  )
}
