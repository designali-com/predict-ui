"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cn } from "cn"

import { SurfaceCard } from "./surface-card"

// Parts of the Twin report flow (Figma "Proposed Twin"): a reading with its
// unit, the number line it sits on, small fact tiles, the checks before a
// report is saved, and the lavender notes that explain a marker.

/** A reading and its unit: "102 mg/dL" (44px), "31 ng/mL" (56px with `size="lg"`). */
function ReportValue({
  value,
  unit,
  size = "md",
  className,
  ...props
}: React.ComponentProps<"p"> & {
  value: React.ReactNode
  unit?: React.ReactNode
  size?: "md" | "lg"
}) {
  return (
    <p
      data-slot="report-value"
      className={cn("flex items-end gap-2 whitespace-nowrap text-foreground", className)}
      {...props}
    >
      <span
        className={cn(
          "font-medium tabular-nums",
          size === "md" ? "text-[44px] leading-[1.05]" : "text-[56px] leading-[1.2]"
        )}
      >
        {value}
      </span>
      {unit ? <span className="text-lg leading-[1.2] text-subtle">{unit}</span> : null}
    </p>
  )
}

type NumberLineMark = {
  /** Where it sits along the line, 0 to 100. The flows draw the line not to scale. */
  at: number
  label?: React.ReactNode
}

type NumberLinePoint = NumberLineMark & {
  /** Where the label sits against the dot: centred over it, ending at it, or starting at it. */
  align?: "center" | "end" | "start"
}

/**
 * A reading on a white line: the lab's range filled in violet, a tick at each
 * limit with its label under it, and a dot for each reading with its label above.
 */
function NumberLine({
  range,
  limits = [],
  points,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  /** The filled part, from and to, 0 to 100. */
  range?: [number, number]
  limits?: NumberLineMark[]
  points: NumberLinePoint[]
}) {
  return (
    <div
      data-slot="number-line"
      role="img"
      className={cn("relative h-[70px] w-full", className)}
      {...props}
    >
      <span className="absolute inset-x-0 top-[34px] h-2.5 rounded-full bg-white dark:bg-white/15" />
      {range ? (
        <span
          className="absolute top-[34px] h-2.5 rounded-full bg-brand/28 dark:bg-primary/40"
          style={{ left: `${range[0]}%`, width: `${range[1] - range[0]}%` }}
        />
      ) : null}
      {limits.map((limit, index) => (
        <React.Fragment key={index}>
          <span
            className="absolute top-[30px] h-[18px] w-0.5 -translate-x-1/2 bg-brand dark:bg-primary"
            style={{ left: `${limit.at}%` }}
          />
          {limit.label ? (
            <span
              className="absolute top-[52px] -translate-x-1/2 text-xs leading-[1.25] whitespace-nowrap text-subtle"
              style={{ left: `${limit.at}%` }}
            >
              {limit.label}
            </span>
          ) : null}
        </React.Fragment>
      ))}
      {points.map((point, index) => (
        <React.Fragment key={index}>
          <span
            className="absolute top-[31px] size-4 -translate-x-1/2 rounded-full border-2 border-white bg-brand dark:border-background dark:bg-primary"
            style={{ left: `${point.at}%` }}
          />
          {point.label ? (
            <span
              className={cn(
                "absolute top-1.5 text-sm leading-[1.25] font-medium whitespace-nowrap text-foreground",
                (point.align ?? "center") === "center" && "-translate-x-1/2",
                point.align === "end" && "-translate-x-full",
                point.align === "start" && "translate-x-1"
              )}
              style={{ left: `${point.at}%` }}
            >
              {point.label}
            </span>
          ) : null}
        </React.Fragment>
      ))}
    </div>
  )
}

/**
 * A small fact on a tinted tile ("Fasting / 12 hours", "Lab low / 30").
 * `size="lg"` is the then-and-now tile: a 48px reading, its unit and a line under it.
 */
function ReportStat({
  label,
  value,
  unit,
  note,
  size = "sm",
  valueClassName,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label: React.ReactNode
  value: React.ReactNode
  unit?: React.ReactNode
  note?: React.ReactNode
  size?: "sm" | "lg"
  valueClassName?: string
}) {
  const lg = size === "lg"
  return (
    <div
      data-slot="report-stat"
      className={cn(
        "flex min-w-0 flex-1 flex-col items-start overflow-hidden rounded-[18px] border border-border bg-tint",
        lg ? "gap-2 px-3.5 py-[18px]" : "gap-1 p-3.5",
        className
      )}
      {...props}
    >
      <span className={cn("whitespace-nowrap text-subtle", lg ? "text-sm" : "text-xs")}>{label}</span>
      <span
        className={cn(
          "whitespace-nowrap text-foreground",
          lg ? "text-[48px] leading-[1.05] font-medium tabular-nums" : "text-[15px]",
          valueClassName
        )}
      >
        {value}
      </span>
      {unit ? <span className="text-sm text-subtle">{unit}</span> : null}
      {note ? <span className="text-sm text-foreground">{note}</span> : null}
    </div>
  )
}

/**
 * One thing read from a report before it is saved ("24 markers read").
 * `attention` draws the title in violet, for a reading that needs fixing; pass
 * `onClick` to make it a button.
 */
function ReportCheck({
  title,
  description,
  attention = false,
  onClick,
  className,
}: {
  title: React.ReactNode
  description?: React.ReactNode
  attention?: boolean
  onClick?: () => void
  className?: string
}) {
  const classes = cn(
    "flex w-full flex-col items-start gap-1 overflow-hidden rounded-[24px] border border-lavender bg-lavender px-[18px] py-[13px] text-start outline-none",
    onClick && "transition-colors hover:bg-[color-mix(in_oklch,var(--lavender),var(--brand)_6%)] focus-visible:ring-2 focus-visible:ring-brand/40",
    className
  )
  const content = (
    <>
      <span
        className={cn(
          "text-[17px] leading-[1.2] font-medium",
          attention ? "text-brand dark:text-primary" : "text-foreground"
        )}
      >
        {title}
      </span>
      {description ? <span className="text-sm leading-5 text-subtle">{description}</span> : null}
    </>
  )
  if (onClick) {
    return (
      <ButtonPrimitive data-slot="report-check" onClick={onClick} className={classes}>
        {content}
      </ButtonPrimitive>
    )
  }
  return (
    <div data-slot="report-check" className={classes}>
      {content}
    </div>
  )
}

/** A lavender card with a violet heading and a short paragraph ("What moves it"). */
function ReportNote({
  title,
  className,
  children,
  ...props
}: React.ComponentProps<typeof SurfaceCard> & { title: React.ReactNode }) {
  return (
    <SurfaceCard
      data-slot="report-note"
      tone="lavender"
      padding="none"
      className={cn("w-full gap-1.5 px-5 py-3.5", className)}
      {...props}
    >
      <h3 className="text-[15px] leading-[1.2] font-medium text-brand dark:text-primary">{title}</h3>
      <div className="text-sm leading-5 text-foreground">{children}</div>
    </SurfaceCard>
  )
}

export { NumberLine, ReportCheck, ReportNote, ReportStat, ReportValue, type NumberLinePoint }
