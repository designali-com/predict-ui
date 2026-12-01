import * as React from "react"

import { GoodToKnow, LavenderCard } from "../../app-map/b01/parts"
import { ScoreRing, StatusChip } from "../../app-map/b05/parts"
import { WhitePage } from "../../app-map/b11/parts"

// Shared parts of reference phone batch 09. These "Predict White" and "Quick
// log" frames repeat the app map's white pages, so the pieces are imported
// read-only from there: the centred prompt (app-map b10), the white page with
// its five-tab dock and the centred state (b11), the lavender cards of rows
// and "Good to know" (b01), the switches and tinted field (b04) and the Form
// ring (b05). Built here: the lavender entry card (17px title, 14px line) and
// the Home page with the ring card.

export { GoodToKnow, LavenderCard, MeasureList } from "../../app-map/b01/parts"
export { SwitchList, TintField } from "../../app-map/b04/parts"
export { ScoreRing, StatusChip } from "../../app-map/b05/parts"
export { PromptPage } from "../../app-map/b10/parts"
export { CentredState, WhitePage } from "../../app-map/b11/parts"

/** A logged entry: a lavender card, 18px in, its 17px title over a 14px grey line. */
export function EntryCard({ title, text }: { title: React.ReactNode; text: React.ReactNode }) {
  return (
    <LavenderCard padding="none" className="gap-1 p-[18px]">
      <h2 className="text-[17px] leading-[1.25] font-medium text-foreground">{title}</h2>
      <p className="text-sm leading-5 text-subtle">{text}</p>
    </LavenderCard>
  )
}

/** Home: the 240px ring in a lavender card with its status chip, "Good to know", the dock on Home. */
export function RingHome({
  lead,
  score,
  label,
  status,
}: {
  lead: React.ReactNode
  score: number
  label: string
  status: string
}) {
  return (
    <WhitePage title="Home" lead={lead} back={false} dock="home">
      <LavenderCard padding="lg" className="items-center gap-3">
        <ScoreRing score={score} label={label} />
        <StatusChip>{status}</StatusChip>
      </LavenderCard>
      <GoodToKnow>Placeholder values for design review.</GoodToKnow>
    </WhitePage>
  )
}
