"use client"

import * as React from "react"

import { HealthButton, type HealthButtonStyle } from "@workspace/ui/predict/health/health-button"
import {
  MarkerRangeChart,
  SeverityChip,
  type MarkerEarlierResult,
  type MarkerSeverity,
} from "@workspace/ui/predict/health/marker-range-chart"
import {
  ScoreCardHeader,
  ScoreCardMeasures,
  ScoreCardNote,
  ScoreCardShell,
  ScoreCardText,
} from "@workspace/ui/predict/health/score-card-shell"

// "Card/Marker": one blood marker from a lab report. Value and unit, a severity
// chip, the lab range chart, a "What … measures" row and one action. Severity
// comes from the server; the card never works it out.

type MarkerCardState = "filled" | "waiting-on-unit" | "not-read" | "older-result" | "no-lab-range"

type MarkerCardProps = Omit<React.ComponentProps<typeof ScoreCardShell>, "children" | "title"> & {
  state?: MarkerCardState
  /** `none` only goes with `no-lab-range`. */
  severity?: MarkerSeverity | "none"
  /** The marker, "LDL cholesterol". */
  name?: string
  date?: string
  value?: number
  unit?: string
  /** The lab's printed range. */
  low?: number
  high?: number
  scaleMin?: number
  scaleMax?: number
  lab?: string
  earlier?: MarkerEarlierResult[]
  /** Text inside the "What … measures" row. */
  measures?: React.ReactNode
  /** The sentence on `waiting-on-unit`, `not-read`, `older-result` and `no-lab-range`. */
  message?: React.ReactNode
  /** Extreme defaults to "See Dr Rao's next step", `not-read` to "Check the value". */
  actionLabel?: React.ReactNode
  /** Glass by default. One screen sets one primary; a severe or extreme next step outranks. */
  actionVariant?: HealthButtonStyle
  onAction?: () => void
  /** Formats the value and axis. */
  format?: (n: number) => string
}

const defaultValue: Record<MarkerSeverity | "none", number> = {
  normal: 3.4,
  mild: 4.62,
  moderate: 5.1,
  severe: 5.8,
  extreme: 6.9,
  none: 4.62,
}

function MarkerCard({
  state = "filled",
  severity = state === "no-lab-range" ? "none" : "normal",
  name = "LDL cholesterol",
  date = state === "older-result" ? "12 Mar 2026" : "12 Nov",
  value,
  unit = "mmol/L",
  low = 2.0,
  high = 4.1,
  scaleMin = 0,
  scaleMax = 6,
  lab = "City Lab",
  earlier,
  measures = "LDL carries cholesterol into your artery walls. Lower is usually better. Your clinician reads it with your other results.",
  message,
  actionLabel,
  actionVariant = "glass",
  onAction,
  format = (n) => n.toFixed(2),
  ...props
}: MarkerCardProps) {
  const v = value ?? defaultValue[severity]
  const header = <ScoreCardHeader title={name} date={date} />

  if (state === "waiting-on-unit") {
    return (
      <ScoreCardShell data-state={state} data-severity={severity} {...props}>
        {header}
        <ScoreCardText className="text-[13px] leading-[1.3]">
          {message ?? "The value is held back until the lab’s unit is confirmed."}
        </ScoreCardText>
      </ScoreCardShell>
    )
  }

  if (state === "not-read") {
    return (
      <ScoreCardShell data-state={state} data-severity={severity} {...props}>
        {header}
        <ScoreCardText className="text-[13px] leading-[1.3]">
          {message ?? "This value couldn’t be read from the report. Check it against the page."}
        </ScoreCardText>
        <HealthButton variant={actionVariant} className="w-full" onClick={onAction}>
          {actionLabel ?? "Check the value"}
        </HealthButton>
      </ScoreCardShell>
    )
  }

  const valueLine = (
    <p className="flex w-full items-baseline gap-1.5 whitespace-nowrap">
      <span className="text-[40px] leading-none font-medium tracking-[-0.03em] tabular-nums">{format(v)}</span>
      <span className="text-[15px] leading-[1.35] text-subtle">{unit}</span>
    </p>
  )
  const label = actionLabel ?? (severity === "extreme" ? "See Dr Rao’s next step" : "Ask Predict AI")
  const footer = (
    <>
      <ScoreCardMeasures label={`What ${name} measures`}>{measures}</ScoreCardMeasures>
      <HealthButton variant={actionVariant} className="w-full" onClick={onAction}>
        {label}
      </HealthButton>
    </>
  )

  if (state === "no-lab-range" || severity === "none") {
    return (
      <ScoreCardShell data-state={state} data-severity="none" {...props}>
        {header}
        {valueLine}
        <ScoreCardText className="text-[13px] leading-[1.3]">
          {message ?? "The lab printed no range for this marker, so no severity is shown."}
        </ScoreCardText>
        {footer}
      </ScoreCardShell>
    )
  }

  return (
    <ScoreCardShell data-state={state} data-severity={severity} {...props}>
      {header}
      {valueLine}
      <SeverityChip severity={severity} />
      <MarkerRangeChart
        severity={severity}
        value={v}
        unit={unit}
        low={low}
        high={high}
        scaleMin={scaleMin}
        scaleMax={scaleMax}
        lab={lab}
        date={date}
        earlier={earlier}
        showSeverityLabel={false}
        showBeyondNote
        format={(n) => (n === low || n === high ? n.toFixed(1) : format(n))}
      />
      {state === "older-result" ? (
        <ScoreCardNote>{message ?? "A newer report would show where it is now."}</ScoreCardNote>
      ) : null}
      {footer}
    </ScoreCardShell>
  )
}

export { MarkerCard, type MarkerCardProps, type MarkerCardState }
