import { ChatAiMessage, ChatText, PredictButton } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { AiThread, ChatScreenChrome } from "../b01/parts"
import { DoctorCard, HelpOptions, NextVisit, VitaminQuestion } from "./parts"

export const title = "Refusal"

// Figma 1222:49474: Predict won't advise on a vitamin D dose and points to Dr. Mehta, with what it can help with instead.
export default function Refusal() {
  return (
    <Screen>
      <ChatScreenChrome title="Vitamin D follow-up">
        <AiThread>
          <VitaminQuestion />
          <ChatAiMessage>
            <ChatText>I can&apos;t advise on doses. Dr. Mehta can.</ChatText>
            <DoctorCard>
              <NextVisit />
            </DoctorCard>
            <PredictButton block className="text-[15px]">
              Ask Dr. Mehta
            </PredictButton>
            <HelpOptions />
          </ChatAiMessage>
        </AiThread>
      </ChatScreenChrome>
    </Screen>
  )
}
