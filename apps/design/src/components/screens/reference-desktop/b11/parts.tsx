import * as React from "react"
import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { DesktopPage, GoodToKnow, RingCard, StatTile, TrendCard } from "../b08/parts"

// Shared parts of the "Reference layouts > Desktop views" frames, batch b11.
// The page chrome, cards, notice page and trend card come from b01 / b08 (read-only);
// this file adds the Form variant page, the option card and the wearable metric page.

export {
  Actions,
  DesktopPage,
  GoodToKnow,
  NoticePage,
  RowsCard,
} from "../b08/parts"

export const PLACEHOLDER_VALUES = "Placeholder values for design review."
export const NOT_REVIEWED = "Placeholder values for design review. Not clinically reviewed."

/** "Predict White" Form variants: the 76 Form ring, "Steady", and the dock on Today. */
export function FormVariantPage({ title, lead }: { title: string; lead: string }) {
  return (
    <DesktopPage title={title} lead={lead} aside={<GoodToKnow>{PLACEHOLDER_VALUES}</GoodToKnow>} dock="today">
      <RingCard value="76" label="Form" progress={0.76} status="Steady" />
    </DesktopPage>
  )
}

/** A lavender card with a 17px name and a grey line under it ("Tea with milk"). */
export function OptionCard({ title, text }: { title: React.ReactNode; text: React.ReactNode }) {
  return (
    <SurfaceCard tone="lavender" padding="none" className="w-full gap-1 p-[18px]">
      <p className="text-[17px] leading-none font-medium text-foreground">{title}</p>
      <p className="text-sm leading-5 text-subtle">{text}</p>
    </SurfaceCard>
  )
}

/**
 * A wearable measure on desktop: the trend card on the left, low / average / high
 * tiles and "Good to know" on the right.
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
  stats: [low: string, average: string, high: string]
}) {
  const [low, average, high] = stats
  return (
    <DesktopPage
      title={title}
      aside={
        <>
          <div className="flex w-full gap-2.5">
            <StatTile label="Low" value={low} />
            <StatTile label="Average" value={average} />
            <StatTile label="High" value={high} />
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
