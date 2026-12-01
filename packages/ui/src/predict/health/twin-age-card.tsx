"use client"

import * as React from "react"

import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { HealthButton } from "@workspace/ui/predict/health/health-button"
import { TwinAgeBar } from "@workspace/ui/predict/health/twin-age-bar"
import { cn } from "@workspace/ui/lib/utils"

// "Card/Twin age": the biological age, on a white glass lens. With a report it
// shows the age, the date and the age bar. Without one it says what is
// missing. Every state that talks about the age says "Not a diagnosis".

type TwinAgeCardState =
  /** The age, the date, the age bar and how it is worked out. */
  | "age-with-gap"
  /** No report yet: book a panel. */
  | "no-report"
  /** New results are in and the age is being worked out. */
  | "results-ready"
  /** Some markers in: a count, and book a full panel. */
  | "learning"
  /** Under 18: the age is not shown. */
  | "off-under-18"

type TwinAgeCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** Figma: State. */
  state?: TwinAgeCardState
  title?: React.ReactNode
  /** Date of the panel, top right on `age-with-gap`. */
  date?: React.ReactNode
  biologicalAge?: number
  calendarAge?: number
  /** Markers in, on `learning`. */
  markersIn?: number
  /** Markers a full panel has. */
  markersTotal?: number
  /** The main sentence. Defaults follow the state. */
  summary?: React.ReactNode | React.ReactNode[]
  /** The small print. Defaults follow the state. */
  note?: React.ReactNode
  /** Button label. Defaults follow the state. No button on `off-under-18`. */
  actionLabel?: React.ReactNode
  onAction?: () => void
}

function TwinAgeCard({
  state = "age-with-gap",
  title = "Biological age",
  date = "12 Nov",
  biologicalAge = 41,
  calendarAge = 38,
  markersIn = 12,
  markersTotal = 24,
  summary,
  note,
  actionLabel,
  onAction,
  className,
  ...props
}: TwinAgeCardProps) {
  const copy: Record<TwinAgeCardState, { summary?: React.ReactNode[]; note?: string; action?: string }> = {
    "age-with-gap": {
      summary: [`From ${markersTotal} markers on ${typeof date === "string" ? date : "your last panel"}.`],
      note: "Worked out from one blood panel. The next panel shows which way it is moving. Not a diagnosis.",
      action: "How this is worked out",
    },
    "no-report": {
      summary: ["Your biological age appears after your first report."],
      note: "Not a diagnosis.",
      action: "Book a panel",
    },
    "results-ready": {
      summary: ["Your new results are in.", "Your biological age is being worked out."],
      note: "Worked out from one blood panel. Not a diagnosis.",
      action: "How this is worked out",
    },
    learning: { summary: ["Add a full panel to see your age."], note: "Not a diagnosis.", action: "Book a panel" },
    "off-under-18": { summary: ["Biological age is not shown under 18."] },
  }
  const c = copy[state]
  const lines = summary === undefined ? (c.summary ?? []) : Array.isArray(summary) ? summary : [summary]
  const small = note ?? c.note
  const action = state === "off-under-18" ? undefined : (actionLabel ?? c.action)
  // Book a panel is the primary; the explainer is a glass button.
  const primary = state === "no-report" || state === "learning"
  const showValue = state === "age-with-gap" || state === "learning"

  return (
    <GlassCard
      tint={0.9}
      blur={20}
      data-slot="twin-age-card"
      data-state={state}
      className={cn(
        "relative flex w-full max-w-[382px] flex-col items-start gap-4 rounded-[20px] p-5 font-app text-foreground",
        className
      )}
      {...props}
    >
      <div className="flex w-full items-baseline gap-2">
        <h3 className="min-w-0 flex-1 text-[17px] leading-[1.25] font-medium tracking-[-0.005em] text-foreground">
          {title}
        </h3>
        {state === "age-with-gap" && date ? (
          <span className="text-[13px] leading-[1.3] whitespace-nowrap text-subtle">{date}</span>
        ) : null}
      </div>

      {showValue ? (
        <p className="flex items-baseline gap-1.5 whitespace-nowrap">
          <span className="text-[56px] leading-none font-medium tracking-[-0.035em] text-foreground tabular-nums">
            {state === "learning" ? markersIn : biologicalAge}
          </span>
          {state === "learning" ? (
            <span className="text-[13px] leading-[1.3] text-subtle">of {markersTotal} markers</span>
          ) : (
            <span className="text-[15px] leading-[1.35] text-subtle">years</span>
          )}
        </p>
      ) : null}

      {lines.length ? (
        <div className="w-full text-[15px] leading-[1.35] text-foreground">
          {lines.map((line, i) => (
            <p key={i} className="text-inherit">{line}</p>
          ))}
        </div>
      ) : null}

      {state === "age-with-gap" ? (
        <TwinAgeBar fill="filled" calendarAge={calendarAge} biologicalAge={biologicalAge} className="max-w-none" />
      ) : null}

      {small ? <p className="w-full text-[13px] leading-[1.3] text-subtle">{small}</p> : null}

      {action ? (
        <HealthButton
          variant={primary ? "primary" : "glass"}
          className={cn("w-full", !primary && "border-foreground/8")}
          onClick={onAction}
        >
          {action}
        </HealthButton>
      ) : null}
    </GlassCard>
  )
}

export { TwinAgeCard, type TwinAgeCardProps, type TwinAgeCardState }
