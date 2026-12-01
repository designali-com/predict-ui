import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cn } from "cn"

import { ChevronLeftIcon } from "./icons"

// Page chrome shared by every phone screen in the PREDICT app (402 × 874).

/** The iOS status bar: "9:41" at 32px from the left. */
function StatusBar({
  time = "9:41",
  className,
  ...props
}: React.ComponentProps<"div"> & { time?: string }) {
  return (
    <div
      data-slot="status-bar"
      className={cn("pointer-events-none absolute inset-x-0 top-0 z-30 h-[54px]", className)}
      {...props}
    >
      <span className="absolute top-5 left-8 text-[15px] leading-none font-medium text-foreground">
        {time}
      </span>
    </div>
  )
}

/**
 * The violet glow behind every screen ("PREDICT / Background / Violet glow").
 * `glow` is the blurred disc rising from the bottom; `fade` adds the hard
 * violet band the dock sits on. Put it first inside the screen.
 */
function VioletBackdrop({
  variant = "glow",
  fadeHeight = 100,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  variant?: "glow" | "fade" | "both"
  /** Height of the bottom band in px: 100 on Care, 114 on Twin and Plans. */
  fadeHeight?: number
}) {
  return (
    <div
      aria-hidden="true"
      data-slot="violet-backdrop"
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
      {...props}
    >
      {variant !== "fade" ? (
        <div className="absolute top-[719px] left-[-95px] size-[593px] rounded-full bg-brand blur-[100px]" />
      ) : null}
      {variant !== "glow" ? (
        <div
          className="absolute inset-x-0 bottom-0 bg-linear-to-t from-brand to-transparent blur-[0.5px]"
          style={{ height: fadeHeight }}
        />
      ) : null}
    </div>
  )
}

/** The 40px tinted square-round back button at the top left. */
function BackButton({
  className,
  "aria-label": ariaLabel = "Back",
  ...props
}: ButtonPrimitive.Props) {
  return (
    <ButtonPrimitive
      data-slot="back-button"
      aria-label={ariaLabel}
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-[20px] bg-tint text-brand outline-none transition-colors hover:bg-lavender focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-foreground",
        className
      )}
      {...props}
    >
      <ChevronLeftIcon />
    </ButtonPrimitive>
  )
}

/**
 * Row under the status bar: back button (or anything) at the start, actions at
 * the end. Sits at y = 56 with 16px side margins, as in Figma.
 */
function TopBar({
  start,
  end,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { start?: React.ReactNode; end?: React.ReactNode }) {
  return (
    <div
      data-slot="top-bar"
      className={cn("relative z-20 flex min-h-10 items-center justify-between gap-3 px-4 pt-14", className)}
      {...props}
    >
      <div className="flex items-center gap-2">{start}</div>
      {children}
      <div className="flex items-center gap-2">{end}</div>
    </div>
  )
}

/** Large page title: 40px Neue Montreal at 1.1 line height. `size="md"` is 36px. */
function PageTitle({
  size = "lg",
  className,
  ...props
}: React.ComponentProps<"h1"> & { size?: "lg" | "md" | "sm" }) {
  return (
    <h1
      data-slot="page-title"
      className={cn(
        "font-normal tracking-normal text-foreground",
        size === "lg" && "text-[40px] leading-[1.1]",
        size === "md" && "text-[36px] leading-[1.1]",
        size === "sm" && "text-[28px] leading-[1.15]",
        className
      )}
      {...props}
    />
  )
}

/** Text under a page title: 16px, regular. `tone="subtle"` is the grey of secondary text. */
function PageLead({
  tone = "default",
  className,
  ...props
}: React.ComponentProps<"p"> & { tone?: "default" | "subtle" }) {
  return (
    <p
      data-slot="page-lead"
      className={cn(
        "text-base leading-[1.25]",
        tone === "subtle" ? "text-subtle" : "text-foreground",
        className
      )}
      {...props}
    />
  )
}

/** Violet 15px heading over a group of cards ("Heart", "Needs review, 3"). */
function SectionLabel({
  action,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { action?: React.ReactNode }) {
  return (
    <div
      data-slot="section-label"
      className={cn("flex items-baseline justify-between gap-3 px-1", className)}
      {...props}
    >
      <h2 className="text-[15px] leading-[1.25] font-medium text-brand dark:text-primary">
        {children}
      </h2>
      {action ? (
        <span className="text-[15px] leading-[1.25] font-medium text-brand dark:text-primary">
          {action}
        </span>
      ) : null}
    </div>
  )
}

/** Underlined violet text link ("Lost access to this number?"). */
function TextLink({
  className,
  ...props
}: ButtonPrimitive.Props) {
  return (
    <ButtonPrimitive
      data-slot="text-link"
      className={cn(
        "inline-flex items-center justify-center gap-1 rounded-sm text-base text-brand underline decoration-from-font underline-offset-2 outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary",
        className
      )}
      {...props}
    />
  )
}

export { BackButton, PageLead, PageTitle, SectionLabel, StatusBar, TextLink, TopBar, VioletBackdrop }
