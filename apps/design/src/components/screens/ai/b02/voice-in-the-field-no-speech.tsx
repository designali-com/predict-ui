import { Screen } from "../../screen"
import { AiThread, ChatScreenChrome } from "../b01/parts"
import { CardActions, FloatingCard, FloatingCardText, FloatingCardTitle, SleepThread } from "./parts"

export const title = "Voice in the field, no speech"

// Figma 1222:48982: the sleep thread with a glass card over it saying no words were heard, with Try again or Type.
export default function VoiceInTheFieldNoSpeech() {
  return (
    <Screen>
      <ChatScreenChrome title="Sleep last night">
        <AiThread>
          <SleepThread />
        </AiThread>
        <FloatingCard top={523} role="status">
          <FloatingCardTitle>No speech heard</FloatingCardTitle>
          <FloatingCardText>I did not hear any words. Try again, or type your question.</FloatingCardText>
          <CardActions primary="Try again" secondary="Type" />
        </FloatingCard>
      </ChatScreenChrome>
    </Screen>
  )
}
