"use client"

import * as React from "react"

import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from "@workspace/ui/components/liquid-glass/glass-dropdown-menu"
import { GlassLens } from "@workspace/ui/components/liquid-glass/glass-lens"
import { cn } from "@workspace/ui/lib/utils"

// "Control/Range": picks how many days a chart shows. `fill` is a segmented
// track whose thumb travels as a liquid glass lens; `menu` is one glass pill
// that opens the list (for large type, or when the segments would not fit).

type RangeValue = 7 | 30 | 90 | "day"
type RangeFit = "fill" | "menu" | "menu-open"

type RangeControlProps = Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
  /** The selected range. Leave it out to let the control keep its own. */
  selected?: RangeValue
  defaultSelected?: RangeValue
  onSelectedChange?: (value: RangeValue) => void
  /** Add a "Day" option before 7 days (hourly heart rate only). */
  day?: boolean
  /** `fill`: a full-width track. `menu`: a pill that opens a menu. `menu-open`: the menu drawn open, in place. */
  fit?: RangeFit
}

const optionLabel = (value: RangeValue) => (value === "day" ? "Day" : `${value} days`)

function CheckMark() {
  return (
    <svg
      aria-hidden
      width={12}
      height={8}
      viewBox="0 0 12 8"
      className="ms-auto shrink-0 fill-none stroke-current"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m.75 3.9 3.2 3.2L11.25.75" />
    </svg>
  )
}

function MenuChevron() {
  return (
    <svg
      aria-hidden
      width={10}
      height={5}
      viewBox="0 0 10 5"
      className="shrink-0 fill-none stroke-current"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m.6.6 4.4 3.8L9.4.6" />
    </svg>
  )
}

/** The G3 glass pill and panel look (white glass, rim light, soft drop shadow). */
const glassPill =
  "border border-white/90 bg-white shadow-[0_10px_34px_-8px_rgb(11_6_17/0.18),inset_0_1px_0_rgb(255_255_255/0.55),inset_0_-1px_0_rgb(255_255_255/0.05)] backdrop-blur-[10px] dark:border-white/10 dark:bg-neutral-800"

function RangeControl({
  selected,
  defaultSelected = 7,
  onSelectedChange,
  day = false,
  fit = "fill",
  className,
  "aria-label": ariaLabel = "Range",
  ...props
}: RangeControlProps) {
  const [own, setOwn] = React.useState<RangeValue>(defaultSelected)
  const value = selected ?? own
  const select = (next: RangeValue) => {
    if (selected === undefined) setOwn(next)
    onSelectedChange?.(next)
  }
  const options: RangeValue[] = day ? ["day", 7, 30, 90] : [7, 30, 90]
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([])

  if (fit === "menu") {
    return (
      <div data-slot="range-control" data-fit={fit} className={cn("inline-flex font-app", className)} {...props}>
        <GlassDropdownMenu>
          <GlassDropdownMenuTrigger
            aria-label={`${ariaLabel}: showing ${optionLabel(value)}`}
            className="h-12 gap-2.5 pr-4 pl-[18px] text-[13px] leading-[1.3] font-normal"
          >
            Showing {optionLabel(value)}
            <MenuChevron />
          </GlassDropdownMenuTrigger>
          <GlassDropdownMenuContent align="start" sideOffset={8} className="w-[220px] rounded-[18px] p-1.5">
            {options.map((option) => (
              <GlassDropdownMenuItem
                key={option}
                onSelect={() => select(option)}
                aria-current={option === value ? "true" : undefined}
                className="h-11 rounded-xl px-2.5 text-[15px] leading-[1.35] font-normal"
              >
                {optionLabel(option)}
                {option === value ? <CheckMark /> : null}
              </GlassDropdownMenuItem>
            ))}
          </GlassDropdownMenuContent>
        </GlassDropdownMenu>
      </div>
    )
  }

  if (fit === "menu-open") {
    return (
      <div
        data-slot="range-control"
        data-fit={fit}
        className={cn("flex w-[220px] flex-col items-start gap-2 font-app text-[13px] leading-[1.3] text-foreground", className)}
        {...props}
      >
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded="true"
          aria-label={`${ariaLabel}: showing ${optionLabel(value)}`}
          className={cn(
            "inline-flex h-12 items-center gap-2.5 rounded-full pr-4 pl-[18px] outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2",
            glassPill
          )}
        >
          Showing {optionLabel(value)}
          <MenuChevron />
        </button>
        <div
          role="menu"
          aria-label={ariaLabel}
          className={cn(
            "flex w-full flex-col overflow-hidden rounded-[18px] py-1.5 shadow-[0_20px_56px_-12px_rgb(11_6_17/0.24),inset_0_1.5px_0_rgb(255_255_255/0.55)] backdrop-blur-[15px]",
            glassPill
          )}
        >
          {options.map((option) => (
            <button
              key={option}
              type="button"
              role="menuitemradio"
              aria-checked={option === value}
              onClick={() => select(option)}
              className="flex min-h-11 w-full items-center gap-2.5 px-4 text-left text-[15px] leading-[1.35] outline-none hover:bg-foreground/5 focus-visible:bg-foreground/8"
            >
              {optionLabel(option)}
              {option === value ? <CheckMark /> : null}
            </button>
          ))}
        </div>
      </div>
    )
  }

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0
    let next = index + step
    if (event.key === "Home") next = 0
    else if (event.key === "End") next = options.length - 1
    else if (!step) return
    event.preventDefault()
    next = (next + options.length) % options.length
    const option = options[next]
    if (option === undefined) return
    select(option)
    tabRefs.current[next]?.focus()
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      data-slot="range-control"
      data-fit={fit}
      data-glass-host=""
      className={cn(
        "relative isolate flex h-12 w-full max-w-[342px] items-stretch gap-0.5 rounded-full border border-white/90 bg-foreground/8 p-1 font-app text-[13px] leading-[1.3] text-foreground dark:border-white/10 dark:bg-white/8",
        className
      )}
      {...props}
    >
      <GlassLens value={String(value)} />
      {options.map((option, index) => {
        const isSelected = option === value
        return (
          <button
            key={option}
            ref={(node) => {
              tabRefs.current[index] = node
            }}
            type="button"
            role="tab"
            aria-selected={isSelected}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => select(option)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={cn(
              "relative flex min-w-0 flex-1 cursor-pointer items-center justify-center rounded-full px-4 text-center whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-foreground",
              isSelected ? "font-medium" : "font-normal"
            )}
          >
            {isSelected ? (
              <span
                aria-hidden
                data-glass-highlight=""
                className="absolute inset-0 rounded-full bg-white shadow-[0_10px_34px_-8px_rgb(11_6_17/0.18),inset_0_1px_0_rgb(255_255_255/0.55)] [[data-glass-moving]_&]:opacity-0 dark:bg-neutral-700"
              />
            ) : null}
            <span className="relative z-20">{optionLabel(option)}</span>
          </button>
        )
      })}
    </div>
  )
}

export { RangeControl, type RangeControlProps, type RangeFit, type RangeValue }
