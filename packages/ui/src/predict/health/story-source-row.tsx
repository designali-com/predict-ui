"use client"

import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

// "Row/Story and source": the rows under a metric's chart. A filled dot is a
// story row (this measure feeds something: the Daily score, a plan, a doctor's
// note). An open ring is a source row (where the data comes from). Every row
// ends in a chevron. "What this measures" opens in place to explain.

type StorySourceKind =
  /** Story: one of the five in your Daily score. */
  | "daily-score"
  /** Story: a plan is judged by this measure. */
  | "plan"
  /** Story: your doctor asked to see this. */
  | "doctor"
  /** Source: one device. */
  | "source-used"
  /** Source: one device used over another, with the reason. */
  | "source-used-other"
  /** Source: the device has not synced. */
  | "source-not-synced"
  /** Source: access is off. Opens the same settings route as the card's action. */
  | "source-disconnected"
  /** "What this measures": opens in place. */
  | "measures"

type StorySourceRowProps = Omit<React.ComponentProps<"button">, "children" | "title"> & {
  kind?: StorySourceKind
  /** Replaces the main text. */
  title?: React.ReactNode
  /** Replaces the quieter text after the title. */
  detail?: React.ReactNode
  device?: string
  /** The device not used, on `source-used-other`. */
  otherDevice?: string
  reason?: string
  /** Last sync, on `source-not-synced`. */
  since?: string
  /** The app whose access is off, on `source-disconnected`. */
  app?: string
  /** The explanation, on `measures`. A server field. */
  body?: React.ReactNode
  /** Open state, on `measures`. Leave unset to let the row keep its own. */
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Draw the held look (it also shows while the row is held). */
  pressed?: boolean
}

type Mark = "story" | "source" | "off"

function Glyph({ mark }: { mark: Mark }) {
  return (
    <svg aria-hidden width={8} height={8} viewBox="0 0 8 8" className="shrink-0">
      {mark === "off" ? (
        <circle cx={4} cy={4} r={3.25} strokeWidth={1.5} className="fill-none stroke-subtle" />
      ) : (
        <circle cx={4} cy={4} r={4} className={mark === "story" ? "fill-foreground" : "fill-subtle"} />
      )}
    </svg>
  )
}

function Chevron({ direction = "right" }: { direction?: "right" | "down" | "up" }) {
  return (
    <svg
      aria-hidden
      width={7}
      height={12}
      viewBox="0 0 7 12"
      className={cn(
        "h-2.5 shrink-0 fill-none stroke-subtle transition-transform duration-200 ease-out motion-reduce:transition-none",
        direction === "down" && "rotate-90",
        direction === "up" && "-rotate-90"
      )}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m1 1 5 5-5 5" />
    </svg>
  )
}

function StorySourceRow({
  kind = "daily-score",
  title,
  detail,
  device = "Apple Watch",
  otherDevice = "Garmin",
  reason = "worn through the night more reliably",
  since = "Wed 4 Nov",
  app = "Apple Health",
  body = "Resting heart rate is your heart rate while you are still, in beats per minute.",
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  pressed = false,
  onClick,
  className,
  type = "button",
  ...props
}: StorySourceRowProps) {
  const [ownOpen, setOwnOpen] = React.useState(defaultOpen)
  const measures = kind === "measures"
  const open = measures && (openProp ?? ownOpen)
  const bodyId = React.useId()

  const text: Record<StorySourceKind, [React.ReactNode, React.ReactNode]> = {
    "daily-score": ["One of the five in your daily score", null],
    plan: ["Your sleep plan is judged by this", null],
    doctor: ["Your doctor asked to see this", null],
    "source-used": [`From your ${device}`, null],
    "source-used-other": [`${device}, used instead of ${otherDevice}:`, ` ${reason}`],
    "source-not-synced": [device, ` · not synced since ${since}`],
    "source-disconnected": [`${app} access is off`, null],
    measures: ["What this measures", null],
  }
  const [mainText, quietText] = text[kind]
  const mark: Mark = kind.startsWith("source-")
    ? kind === "source-used" || kind === "source-used-other"
      ? "source"
      : "off"
    : "story"

  return (
    <div
      data-slot="story-source-row"
      data-kind={kind}
      data-open={open ? "" : undefined}
      className={cn("w-full max-w-[342px] border-b border-foreground/8 font-app text-foreground dark:border-white/10", className)}
    >
      <button
        type={type}
        aria-expanded={measures ? open : undefined}
        aria-controls={measures ? bodyId : undefined}
        data-pressed={pressed ? "" : undefined}
        onClick={(event) => {
          if (measures) {
            const next = !open
            if (openProp === undefined) setOwnOpen(next)
            onOpenChange?.(next)
          }
          onClick?.(event)
        }}
        className={cn(
          "flex min-h-11 w-full cursor-pointer items-start gap-2.5 p-3.5 text-left outline-none transition-colors duration-140 ease-out focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-inset active:bg-foreground/8 motion-reduce:transition-none dark:active:bg-white/10",
          pressed && "bg-foreground/8 dark:bg-white/10",
          open && "pb-1.5"
        )}
        {...props}
      >
        <span className="flex h-5 shrink-0 items-center">
          <Glyph mark={mark} />
        </span>
        <span className="min-w-0 flex-1 text-[15px] leading-[1.35]">
          {title ?? mainText}
          {detail !== undefined ? (
            <span className="text-subtle"> {detail}</span>
          ) : quietText ? (
            <span className="text-subtle">{quietText}</span>
          ) : null}
        </span>
        <span className="flex h-5 shrink-0 items-center">
          <Chevron direction={measures ? (open ? "up" : "down") : "right"} />
        </span>
      </button>
      {measures ? (
        <div id={bodyId} hidden={!open} className="pr-3.5 pb-3.5 pl-8">
          <p className="text-[15px] leading-[1.35] text-subtle">{body}</p>
        </div>
      ) : null}
    </div>
  )
}

export { StorySourceRow, type StorySourceKind, type StorySourceRowProps }
