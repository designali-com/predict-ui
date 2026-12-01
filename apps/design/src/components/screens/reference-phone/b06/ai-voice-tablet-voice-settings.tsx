import { MessageSquareIcon, MicIcon, SparkleIcon } from "lucide-react"

import { GoodToKnow, MeasureList, WhitePage } from "./parts"

export const title = "AI, voice, tablet / Voice settings"

// Figma 903:5097: Voice, how Predict speaks: voice Calm, speed Normal and
// language English, each opening a choice, then a note.

export default function AiVoiceTabletVoiceSettings() {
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
