import * as React from "react"
import { VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { DesktopScreen } from "../../desktop-screen"
import { TopNav } from "../b01/parts"
import { OptionCard } from "../b11/parts"

// Shared parts of the "Reference layouts > Desktop views" frames, batch b13.
// The page chrome, rows, fields, "Good to know" and the wearable metric page come
// read-only from b01, b08 and b11; this file adds the dimmed "how sure" dialog and
// the icon used in the overview rows.

export { DesktopPage, GoodToKnow, RowsCard, TintField } from "../b01/parts"
export { Actions } from "../b08/parts"
export { MetricPage, NOT_REVIEWED } from "../b11/parts"

/** Wraps a lucide icon at 20px in the brand colour, for the overview rows. */
export function rowIcon(Icon: React.ComponentType<{ className?: string }>) {
  return <Icon className="size-5 text-brand dark:text-primary" />
}

/**
 * A 640px dialog over a fully dimmed page: a 28px title, a grey line, lavender
 * cards (a 17px name over a grey line) and one violet action.
 */
export function SheetDialog({
  id,
  title,
  text,
  cards,
  action,
}: {
  id: string
  title: string
  text: string
  cards: { title: string; text: string }[]
  action: string
}) {
  return (
    <DesktopScreen>
      <VioletBackdrop variant="fade" fadeHeight={289} />
      <TopNav />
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
        {cards.map((card) => (
          <OptionCard key={card.title} title={card.title} text={card.text} />
        ))}
        <PredictButton className="px-6">{action}</PredictButton>
      </section>
    </DesktopScreen>
  )
}
