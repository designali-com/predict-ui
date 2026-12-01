"use client"

import * as React from "react"

import { HealthButton } from "@workspace/ui/predict/health/health-button"
import { cn } from "@workspace/ui/lib/utils"

// "Card/Report": where the blood report is, from the lab to the reviewed
// result. The wait at the lab is dated, never counted down. When only some
// results are in, the card counts what is in.

type ReportCardState =
  /** The report is in: count and date, and a button to open it. */
  | "your-report"
  /** The report is in and a named doctor has reviewed it. */
  | "reviewed"
  /** At the lab: dated, no button. */
  | "at-the-lab"
  /** Reading the uploaded pages, with a progress bar. */
  | "reading"
  /** Some markers are in: counts them, and opens what is in. */
  | "some-in"

type ReportCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** Figma: State. */
  state?: ReportCardState
  title?: React.ReactNode
  /** Lines under the title. Defaults follow the state. Pass an array for two lines. */
  body?: React.ReactNode | React.ReactNode[]
  /** Button label. Defaults follow the state. No button on `at-the-lab` and `reading`. */
  actionLabel?: React.ReactNode
  onAction?: () => void
  /** Reading progress on `reading`, 0 to 1. */
  progress?: number
}

const defaults: Record<ReportCardState, { body: string[]; action?: string }> = {
  "your-report": { body: ["28 markers from your 12 Nov blood panel."], action: "Open the report" },
  reviewed: { body: ["28 markers, reviewed by Dr Rao on 14 Nov."], action: "Open the report" },
  "at-the-lab": { body: ["At the lab since Mon 23 Nov.", "Results appear here as they arrive."] },
  reading: { body: ["Reading your report: 2 pages left."] },
  "some-in": { body: ["21 of 28 markers are in.", "The rest appear here as they arrive."], action: "See the 21 results" },
}

function ReportCard({
  state = "your-report",
  title = "Blood report",
  body,
  actionLabel,
  onAction,
  progress = 0.5,
  className,
  ...props
}: ReportCardProps) {
  const copy = defaults[state]
  const lines = body === undefined ? copy.body : Array.isArray(body) ? body : [body]
  const action = actionLabel ?? copy.action
  const value = Math.round(Math.min(1, Math.max(0, progress)) * 100)

  return (
    <div
      data-slot="report-card"
      data-state={state}
      className={cn(
        "relative flex w-full max-w-[382px] flex-col items-start gap-4 rounded-[20px] border border-white/90 bg-lavender p-5 font-app text-foreground dark:border-white/12",
        className
      )}
      {...props}
    >
      <h3 className="w-full text-[17px] leading-[1.25] font-medium tracking-[-0.005em]">{title}</h3>
      <div className="w-full text-[15px] leading-[1.35]">
        {lines.map((line, i) => (
          <p key={i} className="text-inherit">{line}</p>
        ))}
      </div>
      {state === "reading" ? (
        <div
          role="progressbar"
          aria-label="Reading your report"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={value}
          className="h-1 w-full overflow-hidden rounded-[3px] bg-foreground/14 dark:bg-white/18"
        >
          <div
            className="h-full rounded-[3px] bg-foreground transition-[width] duration-500 motion-reduce:transition-none"
            style={{ width: `${value}%` }}
          />
        </div>
      ) : null}
      {action && state !== "at-the-lab" && state !== "reading" ? (
        <HealthButton variant="glass" className="w-full" onClick={onAction}>
          {action}
        </HealthButton>
      ) : null}
    </div>
  )
}

export { ReportCard, type ReportCardProps, type ReportCardState }
