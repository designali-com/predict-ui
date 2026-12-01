import { DesktopRefPage, TitleCard } from "./parts"

export const title = "AI, voice, tablet / Ask card"

// Figma 903:13937: Try asking on desktop, two suggested questions as lavender cards.
export default function AiVoiceTabletAskCard() {
  return (
    <DesktopRefPage title="Try asking" lead="Tap a question.">
      <TitleCard title="How is my recovery?">From sleep and HRV.</TitleCard>
      <TitleCard title="What changed this week?">Your trends.</TitleCard>
    </DesktopRefPage>
  )
}
