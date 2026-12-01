import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

// "Element/Band": the band of "your usual" on a chart. How it is drawn says how
// mature the baseline is: a bracket while it is new, broken edges while it
// settles, solid edges once it holds, and a post where a new device starts it.

type ElementBandMaturity =
  /** Nights 3 to 13: a 6px bracket at the right end, no fill. */
  | "bracket"
  /** Nights 14 to 27: filled, with dashed edges. */
  | "broken"
  /** Night 28 on: filled, with solid edges. */
  | "solid"
  /** The band restarts after a device change, behind a dotted post. */
  | "device-change"

type ElementBandProps = Omit<React.ComponentProps<"div">, "children"> & {
  maturity?: ElementBandMaturity
  /** Show the "Your usual" label above the band. */
  showLabel?: boolean
  label?: React.ReactNode
  /** Label over the post when `maturity` is `device-change`. */
  deviceLabel?: React.ReactNode
  /** Where the post sits on `device-change`, 0 to 1 of the width. */
  changeAt?: number
}

const defaultLabels: Record<ElementBandMaturity, string> = {
  bracket: "Your usual, still learning",
  broken: "Your usual, settling",
  solid: "Your usual",
  "device-change": "Your usual, since your new watch",
}

/** 1px dashes, 4 on and 4 off. */
const dashedEdge =
  "bg-[linear-gradient(to_right,var(--subtle)_50%,transparent_0)] bg-[length:8px_1px] bg-repeat-x"

function ElementBand({
  maturity = "bracket",
  showLabel = true,
  label = "Your usual",
  deviceLabel = "New watch",
  changeAt = 0.585,
  className,
  "aria-label": ariaLabel,
  ...props
}: ElementBandProps) {
  const post = `${Math.min(1, Math.max(0, changeAt)) * 100}%`
  // The band starts 8px after the post.
  const bandLeft = maturity === "device-change" ? `calc(${post} + 8.5px)` : "0px"
  const filled = maturity !== "bracket"
  const edge = maturity === "broken" ? dashedEdge : "bg-subtle"

  return (
    <div
      role="img"
      aria-label={ariaLabel ?? defaultLabels[maturity]}
      data-slot="element-band"
      data-maturity={maturity}
      className={cn("relative h-20 w-full max-w-[342px] font-app text-[13px] leading-[1.3]", className)}
      {...props}
    >
      {filled ? (
        <>
          <span
            aria-hidden
            className="absolute top-8 right-0 h-9 bg-brand/12 dark:bg-brand/35"
            style={{ left: bandLeft }}
          />
          <span aria-hidden className={cn("absolute top-8 right-0 h-px", edge)} style={{ left: bandLeft }} />
          <span aria-hidden className={cn("absolute top-[67px] right-0 h-px", edge)} style={{ left: bandLeft }} />
        </>
      ) : (
        <span aria-hidden className="absolute top-8 right-0 h-9 w-1.5 border-y border-r border-subtle" />
      )}

      {maturity === "device-change" ? (
        <span
          aria-hidden
          className="absolute top-6 h-[52px] w-[1.5px] bg-[linear-gradient(to_bottom,var(--subtle)_2px,transparent_0)] bg-[length:1.5px_5px] bg-repeat-y"
          style={{ left: post }}
        />
      ) : null}

      {maturity === "device-change" ? (
        <>
          <span
            aria-hidden
            className="absolute top-[3px] whitespace-nowrap text-subtle"
            style={{ left: `calc(${post} - 30px)` }}
          >
            {deviceLabel}
          </span>
          {showLabel ? (
            <span aria-hidden className="absolute top-[3px] right-0 whitespace-nowrap text-subtle">
              {label}
            </span>
          ) : null}
        </>
      ) : showLabel ? (
        <span
          aria-hidden
          className={cn(
            "absolute top-[11px] whitespace-nowrap text-subtle",
            maturity === "bracket" ? "right-2.5 text-right" : "left-0"
          )}
        >
          {label}
        </span>
      ) : null}
    </div>
  )
}

export { ElementBand, type ElementBandMaturity, type ElementBandProps }
