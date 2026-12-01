import { MicIcon } from "lucide-react"

import { ActionRow, DesktopPage, PrimaryAction, StatusHero, StatusLayout } from "./parts"

export const title = "AI, voice, tablet / Voice"

// Figma 903:14095: voice capture, "Listening" with a mic and a Stop action.
export default function AiVoiceTabletVoice() {
  return (
    <DesktopPage>
      <StatusLayout>
        <StatusHero icon={<MicIcon />} title="Listening">
          Say what you ate or how you feel.
        </StatusHero>
        <ActionRow>
          <PrimaryAction>Stop</PrimaryAction>
        </ActionRow>
      </StatusLayout>
    </DesktopPage>
  )
}
