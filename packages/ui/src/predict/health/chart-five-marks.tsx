"use client"

import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

// "Chart/Five marks": last night's five measures, each against its own usual.
// Each part is a capsule (the usual) with a 12px dot: inside the capsule when
// the night was in your usual, 8px above or below it when not. The state is
// also said in words under the label, so it never rests on position alone.

type ChartFiveMarksState =
  /** Inside your usual: the dot sits in the capsule. */
  | "inside"
  /** Above your usual: the dot sits 8px above the capsule. */
  | "above"
  /** Below your usual: the dot sits 8px below the capsule. */
  | "below"
  /** Not worn last night: an empty capsule. */
  | "not-worn"
  /** Not measured on this device: the label only. */
  | "no-sensor"

type ChartFiveMarksFill =
  /** Every measure has a reading. */
  | "all-worn"
  /** Sleep was not worn. */
  | "some-not-worn"
  /** This device has no temperature sensor. */
  | "one-not-on-this-device"
  /** One row per part, for the largest type size. */
  | "list"

type ChartFiveMarksPart = {
  /** Short measure name, for example "Resting HR". */
  label: string
  state: ChartFiveMarksState
}

type ChartFiveMarksProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** How many measures were inside your usual, 0 to 5. Picks the sample parts. */
  inUsual?: 0 | 1 | 2 | 3 | 4 | 5
  fill?: ChartFiveMarksFill
  /** Your own parts. Overrides `inUsual` and the sample data. */
  parts?: ChartFiveMarksPart[]
  /** Makes each part a button that opens that measure. */
  onPartSelect?: (part: ChartFiveMarksPart, index: number) => void
}

const statusText: Record<ChartFiveMarksState, string | null> = {
  inside: null,
  above: "Above",
  below: "Below",
  "not-worn": "Not worn",
  "no-sensor": "No sensor",
}

const sampleBase: { label: string; out: "above" | "below" }[] = [
  { label: "Resting HR", out: "below" },
  { label: "HRV", out: "above" },
  { label: "Breathing", out: "below" },
  { label: "Temp", out: "above" },
  { label: "Sleep", out: "below" },
]
/** The order in which the sample measures come back inside. */
const sampleOrder = [0, 1, 2, 4, 3]

function sampleParts(inUsual: number, fill: ChartFiveMarksFill): ChartFiveMarksPart[] {
  const absent = fill === "some-not-worn" ? 4 : fill === "one-not-on-this-device" ? 3 : -1
  const inside = new Set(sampleOrder.filter((i) => i !== absent).slice(0, inUsual))
  return sampleBase.map((part, i) => ({
    label: part.label,
    state:
      i === absent
        ? fill === "some-not-worn"
          ? "not-worn"
          : "no-sensor"
        : inside.has(i)
          ? "inside"
          : part.out,
  }))
}

function joinNames(names: string[]) {
  if (names.length <= 1) return names.join("")
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`
}

function summary(parts: ChartFiveMarksPart[]) {
  const measured = parts.filter((p) => p.state === "inside" || p.state === "above" || p.state === "below")
  const inside = parts.filter((p) => p.state === "inside").map((p) => p.label)
  const above = parts.filter((p) => p.state === "above").map((p) => p.label)
  const below = parts.filter((p) => p.state === "below").map((p) => p.label)
  const notWorn = parts.filter((p) => p.state === "not-worn").map((p) => p.label)
  const noSensor = parts.filter((p) => p.state === "no-sensor").map((p) => p.label)
  return [
    `${inside.length} of ${measured.length} inside your usual${inside.length ? `: ${joinNames(inside)}` : ""}.`,
    above.length ? `${joinNames(above)} above.` : "",
    below.length ? `${joinNames(below)} below.` : "",
    notWorn.length ? `${joinNames(notWorn)} not worn.` : "",
    noSensor.length ? `${joinNames(noSensor)} not measured on this device.` : "",
  ]
    .filter(Boolean)
    .join(" ")
}

function partLabel(part: ChartFiveMarksPart) {
  switch (part.state) {
    case "inside":
      return `${part.label}, inside your usual`
    case "above":
      return `${part.label}, above your usual`
    case "below":
      return `${part.label}, below your usual`
    case "not-worn":
      return `${part.label}, not worn`
    default:
      return `${part.label}, not measured on this device`
  }
}

const capsule = "absolute h-6 w-14 rounded-xl border border-subtle bg-brand/12 dark:bg-brand/35"
const dot = "absolute size-3 rounded-full bg-foreground"
const caption = "text-[13px] leading-[1.3] text-subtle"

/** One column: capsule, dot, label and status. 62 x 108. */
function ColumnPart({ part }: { part: ChartFiveMarksPart }) {
  const status = statusText[part.state]
  return (
    <>
      {part.state !== "no-sensor" ? <span aria-hidden className={cn(capsule, "top-5 left-[3px]")} /> : null}
      {part.state === "inside" ? <span aria-hidden className={cn(dot, "top-[26px] left-[25px]")} /> : null}
      {part.state === "above" ? <span aria-hidden className={cn(dot, "top-0 left-[25px]")} /> : null}
      {part.state === "below" ? <span aria-hidden className={cn(dot, "top-[52px] left-[25px]")} /> : null}
      <span aria-hidden className={cn(caption, "absolute inset-x-0 top-[72px] text-center")}>
        {part.label}
        {status ? <span className="block font-medium">{status}</span> : null}
      </span>
    </>
  )
}

/** One row of the list form: label, status, then the 96 x 24 mark. */
function RowPart({ part }: { part: ChartFiveMarksPart }) {
  const status = statusText[part.state]
  return (
    <>
      <span aria-hidden className={cn(caption, "min-w-0 flex-1 text-left")}>
        {part.label}
      </span>
      {status ? (
        <span aria-hidden className={cn(caption, "shrink-0 text-right font-medium whitespace-nowrap")}>
          {status}
        </span>
      ) : null}
      <span aria-hidden className="relative h-6 w-24 shrink-0">
        {part.state !== "no-sensor" ? <span className={cn(capsule, "top-0 left-5")} /> : null}
        {part.state === "inside" ? <span className={cn(dot, "top-1.5 left-[42px]")} /> : null}
        {part.state === "above" ? <span className={cn(dot, "top-1.5 left-[84px]")} /> : null}
        {part.state === "below" ? <span className={cn(dot, "top-1.5 left-0")} /> : null}
      </span>
    </>
  )
}

function ChartFiveMarks({
  inUsual = 3,
  fill = "all-worn",
  parts: partsProp,
  onPartSelect,
  className,
  "aria-label": ariaLabel,
  ...props
}: ChartFiveMarksProps) {
  const parts = partsProp ?? sampleParts(inUsual, fill)
  const interactive = typeof onPartSelect === "function"
  const label = ariaLabel ?? summary(parts)
  const list = fill === "list"

  const partClass = list
    ? "relative flex min-h-11 w-full items-center gap-3 text-left"
    : "absolute top-0 h-[108px] w-[62px]"
  const focus = "rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring"

  return (
    <div
      role={interactive ? "group" : "img"}
      aria-label={label}
      data-slot="chart-five-marks"
      data-fill={fill}
      className={cn(
        "w-[342px] shrink-0 font-app",
        list ? "flex flex-col gap-1" : "relative h-[108px]",
        className
      )}
      {...props}
    >
      {parts.map((part, i) => {
        const style = list ? undefined : { left: i * 70 }
        const content = list ? <RowPart part={part} /> : <ColumnPart part={part} />
        return interactive ? (
          <button
            key={`${part.label}-${i}`}
            type="button"
            aria-label={partLabel(part)}
            data-state={part.state}
            className={cn(partClass, focus, "cursor-pointer")}
            style={style}
            onClick={() => onPartSelect?.(part, i)}
          >
            {content}
          </button>
        ) : (
          <div key={`${part.label}-${i}`} data-state={part.state} className={partClass} style={style}>
            {content}
          </div>
        )
      })}
    </div>
  )
}

export {
  ChartFiveMarks,
  type ChartFiveMarksFill,
  type ChartFiveMarksPart,
  type ChartFiveMarksProps,
  type ChartFiveMarksState,
}
