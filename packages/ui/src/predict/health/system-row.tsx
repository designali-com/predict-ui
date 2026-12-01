"use client"

import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

// "Row/System": one body system on the Twin, and how its markers read. It
// names the markers, not a count. Not measured says what adds it. The whole
// row opens the system page.

type SystemRowState =
  /** Every marker inside the lab range: a check in a circle. */
  | "in-range"
  /** One or more markers to watch: "Watch" and a solid dot. */
  | "watch"
  /** No markers yet: a hollow dot, and what adds it. */
  | "not-measured"

type SystemRowProps = Omit<React.ComponentProps<"button">, "children"> & {
  /** Figma: State. Named `N to watch` in Figma. */
  state?: SystemRowState
  /** The system ("Heart and vessels"). */
  name?: React.ReactNode
  /** One line on its markers. Defaults follow the state. */
  detail?: React.ReactNode
  /** The word before the dot on `watch`. */
  watchLabel?: React.ReactNode
}

const defaults: Record<SystemRowState, { name: string; detail: string }> = {
  "in-range": { name: "Heart and vessels", detail: "All 6 markers inside the lab range" },
  watch: { name: "Liver", detail: "ALT and GGT outside the lab range" },
  "not-measured": { name: "Kidneys", detail: "Not measured yet. A kidney panel adds it." },
}

function CheckGlyph() {
  return (
    <svg aria-hidden width={20} height={20} viewBox="0 0 20 20" fill="none" className="shrink-0 text-subtle">
      <circle cx={10} cy={10} r={9.25} stroke="currentColor" strokeWidth={1.5} />
      <path d="M6 10L9 13L14 7" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  )
}

function Chevron() {
  return (
    <svg aria-hidden width={6.6} height={11} viewBox="0 0 6.59099 11.0607" fill="none" className="shrink-0 text-subtle">
      <path d="M0.53033 0.53033L5.53033 5.53033L0.53033 10.5303" stroke="currentColor" strokeWidth={1.5} />
    </svg>
  )
}

function SystemRow({
  state = "in-range",
  name,
  detail,
  watchLabel = "Watch",
  className,
  type = "button",
  ...props
}: SystemRowProps) {
  const copy = defaults[state]

  return (
    <button
      type={type}
      data-slot="system-row"
      data-state={state}
      className={cn(
        "flex min-h-[60px] w-full max-w-[342px] items-center gap-2 border-b border-foreground/8 px-3 py-2 text-left font-app outline-none transition-colors duration-140 hover:bg-foreground/4 focus-visible:ring-2 focus-visible:ring-foreground active:bg-foreground/8 motion-reduce:transition-none dark:border-white/10",
        className
      )}
      {...props}
    >
      <span className="flex min-w-0 flex-1 flex-col gap-0.5 text-[15px] leading-[1.35]">
        <span className="text-foreground">{name ?? copy.name}</span>
        <span className="text-subtle">{detail ?? copy.detail}</span>
      </span>
      {state === "in-range" ? <CheckGlyph /> : null}
      {state === "watch" ? (
        <>
          <span className="text-[13px] leading-[1.3] font-medium whitespace-nowrap text-foreground">{watchLabel}</span>
          <span aria-hidden className="size-2.5 shrink-0 rounded-full bg-foreground" />
        </>
      ) : null}
      {state === "not-measured" ? (
        <span aria-hidden className="size-2.5 shrink-0 rounded-full border-[1.5px] border-subtle" />
      ) : null}
      <Chevron />
    </button>
  )
}

export { SystemRow, type SystemRowProps, type SystemRowState }
