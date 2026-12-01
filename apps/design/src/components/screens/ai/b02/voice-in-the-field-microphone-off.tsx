import { Screen } from "../../screen"
import { AiThread, ChatScreenChrome } from "../b01/parts"
import { CardActions, FloatingCard, FloatingCardText, FloatingCardTitle, SleepThread } from "./parts"

export const title = "Voice in the field, microphone off"

// Figma 1222:49107: the sleep thread with a glass card over it saying the microphone is off, with Open settings or Type.
export default function VoiceInTheFieldMicrophoneOff() {
  return (
    <Screen>
      <ChatScreenChrome title="Sleep last night">
        <AiThread>
          <SleepThread />
        </AiThread>
        <FloatingCard top={523} role="status">
          <FloatingCardTitle>The microphone is off</FloatingCardTitle>
          <FloatingCardText>Predict cannot hear you until you turn it on in phone settings.</FloatingCardText>
          <CardActions primary="Open settings" secondary="Type" />
        </FloatingCard>
      </ChatScreenChrome>
    </Screen>
  )
}
