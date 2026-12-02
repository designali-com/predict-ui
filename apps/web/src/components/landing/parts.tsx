import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

/** The landing page's content width: 1440 wide, centred, with side padding on small screens. */
export function LandingContainer({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-[1440px] px-4 md:px-8 xl:px-0", className)} {...props} />
}

/**
 * The grey panel with violet corner brackets used across the page
 * ("Predict. Decode biology.", "The Ecosystem").
 */
export function BracketFrame({ className, children, ...props }: React.ComponentProps<"div">) {
  const corner = "pointer-events-none absolute size-3 border-brand"
  return (
    <div className={cn("relative bg-canvas", className)} {...props}>
      <span aria-hidden className={cn(corner, "-top-px -left-px rounded-tl-[3px] border-t-[3px] border-l-[3px]")} />
      <span aria-hidden className={cn(corner, "-top-px -right-px rounded-tr-[3px] border-t-[3px] border-r-[3px]")} />
      <span aria-hidden className={cn(corner, "-bottom-px -left-px rounded-bl-[3px] border-b-[3px] border-l-[3px]")} />
      <span aria-hidden className={cn(corner, "-right-px -bottom-px rounded-br-[3px] border-r-[3px] border-b-[3px]")} />
      {children}
    </div>
  )
}

/** A section heading inside a BracketFrame: two short centred lines. */
export function BracketHeading({ className, children, ...props }: React.ComponentProps<"h2">) {
  return (
    <BracketFrame className="mx-auto w-full max-w-[720px] px-6 py-6">
      <h2
        className={cn("text-center text-2xl leading-tight font-medium md:text-[32px]", className)}
        {...props}
      >
        {children}
      </h2>
    </BracketFrame>
  )
}
