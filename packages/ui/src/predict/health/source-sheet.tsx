"use client"

import * as React from "react"

import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { ChartFrame, ChartText } from "@workspace/ui/predict/health/chart-lines-kit"
import { HealthButton } from "@workspace/ui/predict/health/health-button"
import { cn } from "@workspace/ui/lib/utils"

// "Sheet/Source": the bottom sheet a source row opens, 402 wide on G3 glass.
// How sure are we, Compare devices, Device changed and Fix a reading. Close is
// an underlined ghost button; filled buttons are kept for real actions.
// Put it inside your sheet or drawer: this draws the panel, not the overlay.

type SourceSheetKind = "how-sure" | "compare-devices" | "device-changed" | "fix-reading"

type SourceSheetLane = {
  /** "Oura Ring". */
  device: string
  /** Last night's reading, said in the lane label ("58 bpm"). */
  reading: string
  /** Seven nights, oldest first. `null` is a night with no reading. */
  values: (number | null)[]
}

type SourceSheetProps = Omit<React.ComponentProps<"section">, "title"> & {
  kind?: SourceSheetKind
  title?: React.ReactNode
  description?: React.ReactNode
  /** The quiet usual line on `how-sure`. A server field. */
  usual?: React.ReactNode
  /** The two lanes on `compare-devices`. The first is the one in your numbers. */
  lanes?: [SourceSheetLane, SourceSheetLane]
  startLabel?: React.ReactNode
  endLabel?: React.ReactNode
  /** The filled action: "Use the watch instead", "Leave this reading out". */
  actionLabel?: React.ReactNode
  onAction?: () => void
  /** "Keep it", on `fix-reading`. */
  keepLabel?: React.ReactNode
  onKeep?: () => void
  closeLabel?: React.ReactNode
  onClose?: () => void
}

const copy: Record<SourceSheetKind, { title: string; description: string; action?: string }> = {
  "how-sure": {
    title: "How sure are we",
    description: "26 of the last 30 nights came from your Apple Watch. Your usual needs 14 of them.",
  },
  "compare-devices": {
    title: "Your devices",
    description:
      "Your ring and your watch both measured last night. Predict uses one and shows the other beside it, never an average.",
    action: "Use the watch instead",
  },
  "device-changed": {
    title: "New device",
    description:
      "You moved from a Garmin to an Apple Watch on 17 Nov. Your usual restarts from that night, so the two are not mixed.",
  },
  "fix-reading": {
    title: "Leave a reading out",
    description: "58 bpm on Sat 21 Nov looks wrong to you? Leave it out of your chart. It stays in Apple Health.",
    action: "Leave this reading out",
  },
}

const sampleLanes: [SourceSheetLane, SourceSheetLane] = [
  { device: "Oura Ring", reading: "58 bpm", values: [56, 57, 55, 58, 56, 57, 58] },
  { device: "Apple Watch", reading: "63 bpm", values: [60, 61, 59, 62, 60, 61, 63] },
]

/** Two lanes: the device in your numbers in ink, the other in the secondary colour. */
function DeviceLanes({
  lanes,
  startLabel,
  endLabel,
}: {
  lanes: [SourceSheetLane, SourceSheetLane]
  startLabel: React.ReactNode
  endLabel: React.ReactNode
}) {
  const [used, other] = lanes
  return (
    <ChartFrame
      height={160}
      aria-label={`Your ${used.device} and your ${other.device} both measured last night: ${used.reading} and ${other.reading}. Predict is using the ${used.device}.`}
      className="w-full"
    >
      {lanes.map((lane, l) => (
        <g key={`${lane.device}-${l}`}>
          <ChartText x={12} top={l === 0 ? 12 : 73} tone={l === 0 ? "ink" : "subtle"}>
            {lane.device} · {lane.reading} last night · {l === 0 ? "in your numbers" : "not in your numbers"}
          </ChartText>
          {lane.values.slice(0, 7).map((v, i) =>
            v === null ? null : (
              <circle
                key={i}
                cx={12 + i * 53}
                cy={l === 0 ? 43 : 104}
                r={l === 0 ? 4 : 3}
                className={l === 0 ? "fill-foreground" : "fill-subtle"}
              />
            )
          )}
        </g>
      ))}
      <ChartText x={12} top={126}>
        {startLabel}
      </ChartText>
      <ChartText x={330} top={126} textAnchor="end">
        {endLabel}
      </ChartText>
    </ChartFrame>
  )
}

function SourceSheet({
  kind = "how-sure",
  title,
  description,
  usual = "Your usual: 55 to 62 bpm on Apple Watch.",
  lanes = sampleLanes,
  startLabel = "Mon 16",
  endLabel = "Sun 22 Nov",
  actionLabel,
  onAction,
  keepLabel = "Keep it",
  onKeep,
  closeLabel = "Close",
  onClose,
  className,
  ...props
}: SourceSheetProps) {
  const c = copy[kind]
  const titleId = React.useId()
  const action = actionLabel ?? c.action

  return (
    <GlassCard
      material="tinted"
      data-slot="source-sheet"
      data-kind={kind}
      className={cn(
        "relative isolate w-full max-w-[402px] rounded-t-[34px] rounded-b-none border border-white/90 bg-background font-app text-foreground shadow-[0_20px_56px_-12px_rgb(11_6_17/0.24),inset_0_1.5px_0_rgb(255_255_255/0.55),inset_0_-1px_0_rgb(255_255_255/0.05)] dark:border-white/10 dark:bg-[color-mix(in_oklch,var(--background),white_8%)]",
        className
      )}
    >
      <section aria-labelledby={titleId} className="flex flex-col items-center gap-4 p-6" {...props}>
        <span aria-hidden className="h-[5px] w-10 shrink-0 rounded-[3px] bg-subtle" />
        <h2 id={titleId} className="w-full text-[20px] leading-[1.1] font-medium tracking-[-0.01em]">
          {title ?? c.title}
        </h2>
        <p className="w-full text-[15px] leading-[1.35]">{description ?? c.description}</p>
        {kind === "how-sure" && usual ? <p className="w-full text-[13px] leading-[1.3] text-subtle">{usual}</p> : null}
        {kind === "compare-devices" ? <DeviceLanes lanes={lanes} startLabel={startLabel} endLabel={endLabel} /> : null}
        {kind === "fix-reading" ? (
          <HealthButton variant="glass" onClick={onKeep} className="w-full">
            {keepLabel}
          </HealthButton>
        ) : null}
        {action ? (
          <HealthButton variant={kind === "fix-reading" ? "primary" : "glass"} onClick={onAction} className="w-full">
            {action}
          </HealthButton>
        ) : null}
        {kind !== "fix-reading" ? (
          <HealthButton variant="ghost" onClick={onClose} className="min-h-11">
            {closeLabel}
          </HealthButton>
        ) : null}
      </section>
    </GlassCard>
  )
}

export { SourceSheet, type SourceSheetKind, type SourceSheetLane, type SourceSheetProps }
