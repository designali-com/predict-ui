import { ChatModeSwitch } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { AiBackdrop, AiDock, AiOrb, AiTopBar, TemporaryChatButton, VoiceCallControls, VoiceStatus } from "./parts"

export const title = "iPhone 18 Pro - 174"

// Figma 932:2431: Ask PREDICT on voice, listening: the orb turned half a turn,
// "Listening", then show as text, the big microphone and end the call in red.
export default function IPhone18Pro1742() {
  return (
    <Screen>
      <AiBackdrop />
      <AiTopBar center={<ChatModeSwitch defaultValue="voice" />} end={<TemporaryChatButton />} />
      <AiOrb x={199} y={290} width={302} height={260} markWidth={42} flipped />
      <VoiceStatus label="Listening" top={427} />
      <VoiceCallControls />
      <AiDock />
    </Screen>
  )
}
