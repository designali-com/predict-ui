import { MicIcon } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { CentredState, WhitePage } from "./parts"

export const title = "AI, voice, tablet / Voice"

// Figma 903:5059: voice logging, listening: the microphone in a lavender disc,
// "Say what you ate or how you feel." and Stop.
export default function AiVoiceTabletVoice() {
  return (
    <WhitePage back={false}>
      <CentredState
        icon={<MicIcon strokeWidth={1.25} />}
        title="Listening"
        text="Say what you ate or how you feel."
      />
      <PredictButton block>Stop</PredictButton>
    </WhitePage>
  )
}
