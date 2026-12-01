"use client"

import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

// "Element/Source line": where a measure comes from. The whole row is one tap
// target that opens "How sure are we". It wraps and never truncates.

type SourceLineKind =
  /** One device supplies the measure. */
  | "one-device"
  /** One device was used over another, with the reason on its own line. */
  | "used-instead"
  /** The device has not synced for a while. */
  | "not-synced"
  /** Access is off. No link line: the card's action says what to do. */
  | "disconnected"

type SourceLineProps = Omit<React.ComponentProps<"button">, "children"> & {
  kind?: SourceLineKind
  device?: string
  /** The device not used, on `used-instead`. */
  otherDevice?: string
  /** Why one device was used, on `used-instead`. */
  reason?: React.ReactNode
  /** Last sync, on `not-synced`. */
  since?: string
  /** The app whose access is off, on `disconnected`. */
  app?: string
  /** Replaces the first line. */
  label?: React.ReactNode
  /** The link line under the text. */
  linkLabel?: React.ReactNode
  /** Draw the pressed look (it also shows while the row is held). */
  pressed?: boolean
}

function SourceLine({
  kind = "one-device",
  device = "Apple Watch",
  otherDevice = "Garmin",
  reason = "Worn through the night more reliably",
  since = "Wed 4 Nov",
  app = "Apple Health",
  label,
  linkLabel = "How sure are we",
  pressed = false,
  className,
  type = "button",
  ...props
}: SourceLineProps) {
  const first =
    label ??
    {
      "one-device": `From your ${device}`,
      "used-instead": `${device}, used instead of ${otherDevice}`,
      "not-synced": `${device} · not synced since ${since}`,
      disconnected: `${app} access is off`,
    }[kind]
  const open = kind === "not-synced" || kind === "disconnected"

  return (
    <button
      type={type}
      data-slot="source-line"
      data-kind={kind}
      data-pressed={pressed ? "" : undefined}
      className={cn(
        "group/source relative flex min-h-11 w-full max-w-[342px] items-start gap-2.5 py-3 text-left font-app text-[13px] leading-[1.3] outline-none",
        "before:absolute before:inset-y-0 before:-inset-x-2 before:rounded-xl before:bg-foreground/8 before:opacity-0 before:transition-opacity active:before:opacity-100 data-[pressed]:before:opacity-100 dark:before:bg-white/10",
        "focus-visible:after:absolute focus-visible:after:inset-y-0 focus-visible:after:-inset-x-2 focus-visible:after:rounded-xl focus-visible:after:ring-2 focus-visible:after:ring-foreground",
        className
      )}
      {...props}
    >
      <svg aria-hidden width={8} height={8} viewBox="0 0 8 8" className="relative mt-[4.5px] shrink-0">
        {open ? (
          <circle cx={4} cy={4} r={3.25} className="fill-none stroke-subtle" strokeWidth={1.5} />
        ) : (
          <circle cx={4} cy={4} r={4} className="fill-subtle" />
        )}
      </svg>
      <span className="relative flex min-w-0 flex-1 flex-col gap-0.5 break-words">
        <span className="text-foreground">{first}</span>
        {kind === "used-instead" && reason ? <span className="text-subtle">{reason}</span> : null}
        {kind !== "disconnected" && linkLabel ? <span className="text-subtle">{linkLabel}</span> : null}
      </span>
      <svg
        aria-hidden
        width={5}
        height={10}
        viewBox="0 0 5 10"
        className="relative shrink-0 self-center fill-none stroke-subtle"
        strokeWidth={1.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m.6.6 3.8 4.4L.6 9.4" />
      </svg>
    </button>
  )
}

export { SourceLine, type SourceLineKind, type SourceLineProps }
