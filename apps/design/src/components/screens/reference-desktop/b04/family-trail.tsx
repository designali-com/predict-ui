import { DesktopRefPage, TitleCard } from "./parts"

export const title = "Family / Trail"

// Figma 903:12757: Recent changes for Mum on desktop, the last 7 days as lavender cards.
export default function FamilyTrail() {
  return (
    <DesktopRefPage title="Recent changes" lead="For Mum, last 7 days.">
      <TitleCard title="Sleep dropped">Three short nights.</TitleCard>
      <TitleCard title="Steps up">Walks resumed.</TitleCard>
    </DesktopRefPage>
  )
}
