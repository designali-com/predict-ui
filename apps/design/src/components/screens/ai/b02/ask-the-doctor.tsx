import { ChatAiMessage, ChatText } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { AiThread, ChatScreenChrome } from "../b01/parts"
import { CardActions, DoctorRow, FloatingCard, FloatingCardText, FloatingCardTitle, VitaminQuestion } from "./parts"

export const title = "Ask the doctor"

// Figma 1228:50253: the question ready to send to Dr. Mehta in a glass card, noting the doctor can already read the 12 Nov report.
export default function AskTheDoctor() {
  return (
    <Screen>
      <ChatScreenChrome title="Vitamin D follow-up">
        <AiThread>
          <VitaminQuestion />
          <ChatAiMessage>
            <ChatText>I can&apos;t advise on doses. Dr. Mehta can.</ChatText>
          </ChatAiMessage>
        </AiThread>
        <FloatingCard top={302} role="dialog" aria-label="Ask Dr. Mehta">
          <FloatingCardTitle size="lg">Ask Dr. Mehta</FloatingCardTitle>
          <DoctorRow />
          <p className="relative w-full rounded-[24px] bg-background p-4 text-base leading-[21px] text-foreground shadow-[inset_0_-1px_8px_rgb(0_0_0/0.1)]">
            Should I take my vitamin D twice a week?
          </p>
          <p className="relative w-full rounded-[24px] bg-background px-4 py-4 text-sm text-foreground">
            Dr. Mehta can already read your 12 Nov report.
          </p>
          <FloatingCardText size="sm">If this is an emergency, call 112.</FloatingCardText>
          <CardActions primary="Send" secondary="Cancel" />
        </FloatingCard>
      </ChatScreenChrome>
    </Screen>
  )
}
