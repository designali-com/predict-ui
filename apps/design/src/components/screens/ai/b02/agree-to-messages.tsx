import { ChatAiMessage, ChatText } from "@workspace/ui/predict/app"
import { ShareSwitch } from "@workspace/ui/predict/app/family"

import { Screen } from "../../screen"
import { AiThread, ChatScreenChrome } from "../b01/parts"
import { CardActions, FloatingCard, FloatingCardText, FloatingCardTitle, VitaminQuestion } from "./parts"

export const title = "Agree to messages"

// Figma 1228:50099: before asking Dr. Mehta, a glass card asks to turn on messages with Mehta Health (switch off, Continue waits).
export default function AgreeToMessages() {
  return (
    <Screen>
      <ChatScreenChrome title="Vitamin D follow-up">
        <AiThread>
          <VitaminQuestion />
          <ChatAiMessage>
            <ChatText>I can&apos;t advise on doses. Dr. Mehta can.</ChatText>
          </ChatAiMessage>
        </AiThread>
        <FloatingCard top={424} role="dialog" aria-label="Messages with Mehta Health">
          <FloatingCardTitle size="lg">Messages with Mehta Health</FloatingCardTitle>
          <div className="relative w-full rounded-[24px] bg-background px-4 py-1.5">
            <ShareSwitch label="Let me message my care team" />
          </div>
          <FloatingCardText size="sm">
            They read what you send. You can see who read it. Turn it off any time in You, under Consent.
          </FloatingCardText>
          <p className="relative text-sm leading-[19px] font-medium text-foreground">If this is an emergency, call 112.</p>
          <CardActions primary="Continue" primaryVariant="muted" secondary="Not now" />
        </FloatingCard>
      </ChatScreenChrome>
    </Screen>
  )
}
