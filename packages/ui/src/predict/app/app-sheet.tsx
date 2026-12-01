"use client"

import * as React from "react"
import { cn } from "cn"

// The bottom sheet of the flows ("Book a visit", "Mark as reviewed"), drawn
// inside the phone. `AppSheet` is the static picture of an open sheet, for
// screens that show one; use the kit's Drawer when it must open and close.

function AppSheet({
  scrim = true,
  scrimClassName,
  handle = true,
  handleClassName,
  className,
  children,
  ...props
}: React.ComponentProps<"section"> & {
  scrim?: boolean
  /** Restyle the scrim, e.g. a violet tint. */
  scrimClassName?: string
  /** Draw the grab handle at the top. */
  handle?: boolean
  /** Restyle the handle, e.g. Figma's 44 × 5 #dadada. */
  handleClassName?: string
}) {
  return (
    <>
      {scrim ? (
        <div aria-hidden="true" data-slot="app-sheet-scrim" className={cn("absolute inset-0 z-40 bg-black/30", scrimClassName)} />
      ) : null}
      <section
        role="dialog"
        aria-modal="true"
        data-slot="app-sheet"
        className={cn(
          "absolute inset-x-[11px] bottom-[11px] z-50 flex flex-col gap-4 rounded-[40px] bg-background px-6 pt-3 pb-6 text-foreground shadow-[0_-8px_40px_rgb(66_0_128/0.18)]",
          className
        )}
        {...props}
      >
        {handle ? (
          <span
            aria-hidden="true"
            className={cn("mx-auto h-1 w-10 shrink-0 rounded-full bg-black/15 dark:bg-white/25", handleClassName)}
          />
        ) : null}
        {children}
      </section>
    </>
  )
}

function AppSheetTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return <h2 className={cn("text-[24px] leading-[1.15] font-normal", className)} {...props} />
}

function AppSheetDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-sm leading-5 text-subtle", className)} {...props} />
}

export { AppSheet, AppSheetDescription, AppSheetTitle }
