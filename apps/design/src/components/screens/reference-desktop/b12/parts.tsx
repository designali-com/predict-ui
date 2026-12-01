import * as React from "react"

import { DesktopPage as PlainPage, NoticeBlock } from "../b03/parts"
import { PrimaryAction, TextCard } from "../b02/parts"

// Shared parts of the "Reference layouts > Desktop views" frames, batch b12.
// Page chrome, cards, the trend card and the empty-state block come read-only
// from earlier batches; this file adds the wearable state page, the metric
// detail page and the dimmed dialog of the "Wearable: Shared" sheets.

import { DesktopPage, GoodToKnow, StatTile } from "../b01/parts"
import { TrendCard } from "../b08/parts"

export { DesktopPage, GoodToKnow, RingCard } from "../b01/parts"
export { RowsCard } from "../b09/parts"

export const PLACEHOLDER = "Placeholder content for design review. Values are examples."
export const PLACEHOLDER_VALUES = "Placeholder values for design review."
export const NOT_REVIEWED = "Placeholder values for design review. Not clinically reviewed."

/** A wearable state page: the top navigation, then an icon disc, a title, a line and one action. */
export function StatePage({
  icon,
  title,
  text,
  action,
}: {
  icon: React.ReactNode
  title: string
  text: string
  action: string
}) {
  return (
    <PlainPage>
      <NoticeBlock icon={icon} title={title} text={text} primary={action} />
    </PlainPage>
  )
}

/**
 * A 640px dialog over a dimmed page: a 28px title, a grey line, two lavender
 * option cards and one violet action.
 */
export function SheetDialog({
  id,
  title,
  text,
  options,
  action,
}: {
  id: string
  title: string
  text: string
  options: { title: string; text: string }[]
  action: string
}) {
  return (
    <PlainPage>
      <div aria-hidden="true" className="absolute inset-0 z-30 bg-black" />
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-title`}
        className="absolute top-1/2 left-1/2 z-40 flex w-[640px] -translate-x-1/2 -translate-y-1/2 flex-col items-start gap-4 rounded-[28px] bg-background p-8 text-foreground"
      >
        <h2 id={`${id}-title`} className="text-[28px] leading-none font-medium">
          {title}
        </h2>
        <p className="text-base leading-[22px] text-subtle">{text}</p>
        {options.map((option) => (
          <TextCard key={option.title} title={option.title}>
            {option.text}
          </TextCard>
        ))}
        <PrimaryAction>{action}</PrimaryAction>
      </section>
    </PlainPage>
  )
}

/**
 * A metric detail page: the 40px title, the lavender trend card (value, unit,
 * "In your usual range", a 14-day line) and, at the side, low / average / high
 * tiles over a "Good to know" note.
 */
export function MetricPage({
  title,
  value,
  unit,
  values,
  stats,
}: {
  title: string
  value: string
  unit: string
  values: number[]
  stats: [string, string, string]
}) {
  const labels = ["Low", "Average", "High"] as const
  return (
    <DesktopPage
      title={title}
      aside={
        <>
          <div className="flex w-full gap-2.5">
            {labels.map((label, i) => (
              <StatTile key={label} label={label} value={stats[i]!} />
            ))}
          </div>
          <GoodToKnow>{NOT_REVIEWED}</GoodToKnow>
        </>
      }
    >
      <TrendCard
        value={value}
        unit={unit}
        status="In your usual range"
        values={values}
        label={`${title} over the last 14 days`}
      />
    </DesktopPage>
  )
}
