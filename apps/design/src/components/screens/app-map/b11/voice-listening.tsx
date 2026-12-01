import { MicIcon } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { CentredState, WhitePage } from "./parts"

export const title = "Voice listening"

// Figma 915:3199: voice input listening. A microphone in a lavender disc,
// "Listening", "Say what you ate or how you feel." and Stop. (The app map shows
// this frame dimmed.)
export default function VoiceListening() {
  return (
    <WhitePage back={false}>
      <CentredState
        icon={<MicIcon strokeWidth={1.5} />}
        title="Listening"
        text="Say what you ate or how you feel."
      />
      <PredictButton block>Stop</PredictButton>
    </WhitePage>
  )
}
