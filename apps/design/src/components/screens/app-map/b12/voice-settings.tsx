import { MessageSquareIcon, MicIcon, SparkleIcon } from "lucide-react"

import { GoodToKnow, MeasureList } from "../b01/parts"
import { WhitePage } from "../b05/parts"

export const title = "Voice settings"

// Figma 915:3245: Voice, how Predict speaks: voice Calm, speed Normal and
// language English, each opening a choice, then a note.
export default function VoiceSettings() {
  return (
    <WhitePage title="Voice" lead="How Predict speaks.">
      <MeasureList
        rows={[
          { icon: <MicIcon strokeWidth={1.5} />, title: "Voice", meta: "Calm" },
          { icon: <SparkleIcon strokeWidth={1.5} />, title: "Speed", meta: "Normal" },
          { icon: <MessageSquareIcon strokeWidth={1.5} />, title: "Language", meta: "English" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
