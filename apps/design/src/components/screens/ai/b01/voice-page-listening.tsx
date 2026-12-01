import * as React from "react"

import { Screen } from "../../screen"
import { AiOrb, VoiceScreenChrome, VoiceStatus } from "./parts"

export const title = "Voice page, listening"

// Figma 968:3587: the voice page while listening. The large orb, "Listening",
// the words so far, and the stop button between show-as-text and mute.
export default function VoicePageListening() {
  return (
    <Screen>
      <VoiceScreenChrome>
        <AiOrb x={199} y={248} width={302} height={260} markWidth={42} flipped />
        <VoiceStatus label="Listening" top={392} />
        <p
          aria-live="polite"
          className="absolute top-[432px] left-1/2 w-[330px] -translate-x-1/2 text-center text-[26px] leading-[33px] font-medium text-foreground"
        >
          Why was my sleep short last
        </p>
      </VoiceScreenChrome>
    </Screen>
  )
}
