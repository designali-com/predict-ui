import * as React from "react"
import type { LucideIcon } from "lucide-react"
import { VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { DesktopScreen } from "../../desktop-screen"
import { TopNav } from "../b01/parts"

// Shared parts of the "Reference layouts > Desktop views" frames, batch b07.
// The signed-in page with a form, list or chart comes from b01 (DesktopPage); this file adds
// the single-message page (icon, title, line, actions), the primary/secondary action pair,
// a person card and the line chart card of Wrist deviation.

/* ------------------------------------------------------------------ message page */

/**
 * A signed-in page with one message: a 120px lavender icon circle, a 28px title and a
 * grey line centred in the page, then the actions on the left, as in the Figma frames.
 */
export function MessagePage({
  icon: Icon,
  title,
  lead,
  children,
}: {
  icon: LucideIcon
  title: React.ReactNode
  lead: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <DesktopScreen>
      <VioletBackdrop variant="fade" fadeHeight={289} />
      <TopNav />
      <main className="absolute top-[179px] left-[47px] flex w-[1826px] flex-col gap-5 pb-6">
        <div className="flex w-full flex-col items-center gap-3.5 pt-[74px]">
          <span className="flex size-[120px] items-center justify-center rounded-full bg-lavender text-brand dark:text-primary">
            <Icon className="size-[52px]" strokeWidth={1.25} aria-hidden="true" />
          </span>
          <h1 className="text-center text-[28px] leading-[34px] font-medium text-foreground">{title}</h1>
          <p className="text-center text-base leading-[22px] text-subtle">{lead}</p>
        </div>
        <div className="flex items-start gap-3">{children}</div>
      </main>
    </DesktopScreen>
  )
}

/* ------------------------------------------------------------------ actions */

/** The violet primary action, 48px tall, sized to its label. */
export function PrimaryAction(props: React.ComponentProps<typeof PredictButton>) {
  return <PredictButton {...props} />
}

/** The lavender secondary action next to it ("Keep it", "Not me"). */
export function SecondaryAction(props: React.ComponentProps<typeof PredictButton>) {
  return <PredictButton variant="soft" {...props} />
}

/* ------------------------------------------------------------------ cards */

/** A lavender card with a name and one grey line ("Shivam K.", "Born 14 Mar 1990"). */
export function PersonCard({ name, detail }: { name: React.ReactNode; detail: React.ReactNode }) {
  return (
    <SurfaceCard tone="lavender" className="w-full gap-1 p-[18px]">
      <p className="text-[17px] leading-none font-medium text-foreground">{name}</p>
      <p className="text-sm leading-5 text-subtle">{detail}</p>
    </SurfaceCard>
  )
}

/** A big reading with its unit beside it: "+0.1 C". */
export function BigReading({ value, unit }: { value: React.ReactNode; unit: React.ReactNode }) {
  return (
    <p className="flex items-end gap-2 whitespace-nowrap">
      <span className="text-[72px] leading-none font-medium text-foreground tabular-nums">{value}</span>
      <span className="text-lg leading-none text-subtle">{unit}</span>
    </p>
  )
}

/**
 * A 966 × 200 line chart: one point per day, oldest on the left, the newest with a dot.
 * Values are plotted between `min` and `max`.
 */
export function LineChart({
  values,
  min,
  max,
  label,
  startLabel,
  endLabel,
}: {
  values: number[]
  min: number
  max: number
  label: string
  startLabel: React.ReactNode
  endLabel: React.ReactNode
}) {
  const width = 966
  const height = 200
  const pad = 8
  const points = values.map((value, index) => {
    const x = pad + (index / Math.max(values.length - 1, 1)) * (width - pad * 2)
    const y = pad + (1 - (value - min) / (max - min)) * (height - pad * 2)
    return [x, y] as const
  })
  const last = points[points.length - 1]
  return (
    <figure className="flex w-full flex-col gap-2.5">
      <svg
        role="img"
        aria-label={label}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        fill="none"
        className="w-full stroke-brand text-brand dark:stroke-primary dark:text-primary"
      >
        <polyline
          points={points.map(([x, y]) => `${x},${y}`).join(" ")}
          strokeWidth={2}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {last ? <circle cx={last[0]} cy={last[1]} r={4} fill="currentColor" stroke="none" /> : null}
      </svg>
      <figcaption className="flex w-full justify-between text-xs leading-none text-subtle">
        <span>{startLabel}</span>
        <span>{endLabel}</span>
      </figcaption>
    </figure>
  )
}
