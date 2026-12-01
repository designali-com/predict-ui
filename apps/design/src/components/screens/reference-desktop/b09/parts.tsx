"use client"

import * as React from "react"

import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import { SurfaceCard } from "@workspace/ui/predict/app"

import { Actions, ListCard, ProgressRing, ToneChip } from "../b03/parts"
import { SwitchRow } from "../b01/parts"

// Shared parts of the "Reference layouts > Desktop views" frames, batch b09.
// The page chrome, layouts and cards come read-only from b01 and b03.

export { Actions, DesktopPage, GoodToKnow, WideLayout } from "../b03/parts"
export { DesktopDock } from "../b01/parts"

export const PLACEHOLDER = "Placeholder content for design review. Values are examples."
export const PLACEHOLDER_VALUES = "Placeholder values for design review."

/**
 * Notification and tip pages: a 120px lavender disc with an icon, a 28px title
 * and a grey line centred on the page, the actions under it on the left.
 */
export function NoticeHero({
  icon,
  title,
  text,
  primary,
  secondary,
}: {
  icon: React.ReactNode
  title: React.ReactNode
  text: React.ReactNode
  primary: React.ReactNode
  secondary?: React.ReactNode
}) {
  return (
    <main className="absolute top-[179px] left-[47px] flex w-[1826px] flex-col items-start gap-5 pb-6">
      <div className="flex w-full flex-col items-center gap-3.5">
        <div aria-hidden="true" className="h-[200px] w-2.5" />
        <div
          aria-hidden="true"
          className="flex size-[120px] items-center justify-center rounded-full bg-lavender text-brand dark:text-primary [&_svg]:size-[52px]"
        >
          {icon}
        </div>
        <h1 className="w-full text-center text-[28px] leading-[34px] font-medium text-foreground">{title}</h1>
        <p className="w-full text-center text-base leading-[22px] text-subtle">{text}</p>
      </div>
      <Actions primary={primary} secondary={secondary} />
    </main>
  )
}

/** A lavender card of toggle rows with hairlines between them. */
export function SwitchCard({ rows }: { rows: { label: string; on?: boolean }[] }) {
  return (
    <ListCard>
      <div role="group" className="flex w-full flex-col divide-y divide-border">
        {rows.map((row) => (
          <SwitchRow key={row.label} label={row.label} defaultChecked={row.on} />
        ))}
      </div>
    </ListCard>
  )
}

/** A lavender card of tappable rows: an icon, a name, an optional grey value, a chevron. */
export function RowsCard({
  rows,
  tile = true,
}: {
  rows: { icon: React.ReactNode; title: string; meta?: string }[]
  /** Put the icon in a 40px lavender tile (devices) or bare (readings). */
  tile?: boolean
}) {
  return (
    <ListCard>
      <ListGroup divided>
        {rows.map((row) => (
          <ListRow
            key={row.title}
            leading={
              tile ? (
                <IconTile>{row.icon}</IconTile>
              ) : (
                <span className="flex size-10 shrink-0 items-center justify-center text-brand dark:text-primary [&_svg]:size-6">
                  {row.icon}
                </span>
              )
            }
            title={row.title}
            meta={row.meta}
          />
        ))}
      </ListGroup>
    </ListCard>
  )
}

/** The big lavender card with a 240px progress ring and a green status chip under it. */
export function RingCard({
  value,
  max,
  caption,
  status,
}: {
  value: number
  max: number
  caption: string
  status: string
}) {
  return (
    <SurfaceCard tone="lavender" padding="lg" className="w-full items-center gap-3">
      <ProgressRing value={value} max={max} caption={caption} />
      <ToneChip>{status}</ToneChip>
    </SurfaceCard>
  )
}
