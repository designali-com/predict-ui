import { GaugeIcon, MessageSquareIcon, MicIcon } from "lucide-react"

import { DesktopPage, GoodToKnow, RowsCard, SplitLayout } from "./parts"

export const title = "AI, voice, tablet / Voice settings"

// Figma 903:14196: "Voice" settings, how Predict speaks: voice, speed and language.
export default function AiVoiceTabletVoiceSettings() {
  return (
    <DesktopPage>
      <SplitLayout
        title="Voice"
        lead="How Predict speaks."
        side={<GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>}
      >
        <RowsCard
          label="Voice settings"
          rows={[
            { icon: <MicIcon />, title: "Voice", meta: "Calm" },
            { icon: <GaugeIcon />, title: "Speed", meta: "Normal" },
            { icon: <MessageSquareIcon />, title: "Language", meta: "English" },
          ]}
        />
      </SplitLayout>
    </DesktopPage>
  )
}
