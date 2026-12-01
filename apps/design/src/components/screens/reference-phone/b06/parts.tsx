"use client"

import * as React from "react"
import { Clock } from "lucide-react"

import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"

// Shared parts of reference phone batch 06. The Twin frames (Family challenge,
// Care team, Book a visit, blood test, Pay, Booked, You) repeat the app map's
// Family pages (batch 15) and set-up forms (batch 6); the white pages (Voice,
// Ask Predict, Try asking, Sources, Medicines) repeat batches 8 and 11, and the
// capture prompts (barcode, report) batch 8. They are imported read-only from
// there; only the glass-card rows and the time field are new here.

export { AllMetricsCard, ChallengeRing, FamilyCard, FamilyPage } from "../../app-map/b15/parts"
export { SetupDate, SetupPage, SetupSelect } from "../../app-map/b06/parts"
export { TwinPage as TwinScene } from "../../app-map/b02/parts"
export { CapturePage, FlowPage, GoodToKnow as FlowNote, ItemCard } from "../../app-map/b08/parts"
export { ChatBubble, GoodToKnow, LavenderCard, MeasureList, WhitePage } from "../../app-map/b11/parts"

export type CardRow = { icon: React.ReactNode; title: string; meta: string }

/** Rows inside a Twin glass card: lavender icon tile, title, grey meta, chevron. No hairlines. */
export function CardRows({ rows }: { rows: CardRow[] }) {
  return (
    <ListGroup className="-mx-1.5 w-[calc(100%+12px)] gap-1">
      {rows.map((row) => (
        <ListRow
          key={row.title}
          leading={<IconTile>{row.icon}</IconTile>}
          title={row.title}
          meta={row.meta}
        />
      ))}
    </ListGroup>
  )
}

/** The pill time field: "10:30 AM" and a clock at the end, beside the set-up date. */
export function SetupTime({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex h-12 w-[290px] items-center justify-between rounded-full border border-black/10 bg-white/60 px-5 text-sm text-subtle outline-none focus-visible:ring-2 focus-visible:ring-brand/40 dark:border-white/15 dark:bg-white/10"
    >
      <span>{placeholder}</span>
      <Clock className="size-5" strokeWidth={1.5} aria-hidden="true" />
    </button>
  )
}
