import { ChatAiMessage, ChatText, PredictButton } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { AiThread, ChatScreenChrome } from "../b01/parts"
import { HelpOptions, VitaminQuestion } from "./parts"

export const title = "Refusal, no doctor yet (assumed)"

// Figma 1228:50615: Predict won't advise on a dose and there's no doctor on Predict yet, so it offers Choose a doctor and what it can help with.
export default function RefusalNoDoctorYetAssumed() {
  return (
    <Screen>
      <ChatScreenChrome title="Vitamin D follow-up">
        <AiThread>
          <VitaminQuestion />
          <ChatAiMessage>
            <ChatText>I can&apos;t advise on doses. A doctor can. You have no doctor on Predict yet.</ChatText>
            <PredictButton block className="text-[15px]">
              Choose a doctor
            </PredictButton>
            <HelpOptions />
          </ChatAiMessage>
        </AiThread>
      </ChatScreenChrome>
    </Screen>
  )
}
