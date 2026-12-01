import { ChatAiMessage, ChatText, PredictButton } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { AiThread, ChatScreenChrome } from "../b01/parts"
import { DoctorCard, VitaminQuestion } from "./parts"

export const title = "Sent to the doctor"

// Figma 1228:50380: the question went to Dr. Mehta at 10:42 am; no reply time is promised, with a way to open messages.
export default function SentToTheDoctor() {
  return (
    <Screen>
      <ChatScreenChrome title="Vitamin D follow-up">
        <AiThread>
          <VitaminQuestion />
          <ChatAiMessage>
            <ChatText>I can&apos;t advise on doses. Dr. Mehta can.</ChatText>
            <DoctorCard>
              <p className="w-full text-base leading-[21px] font-medium text-foreground">Sent to Dr. Mehta, 10:42 am</p>
              <ChatText tone="muted">No reply time is promised. Your visit is Thu, 3 Dec, 10:30 am, video.</ChatText>
              <PredictButton variant="soft" block className="text-[15px]">
                Open messages
              </PredictButton>
            </DoctorCard>
          </ChatAiMessage>
        </AiThread>
      </ChatScreenChrome>
    </Screen>
  )
}
