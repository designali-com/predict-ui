"use client"

import * as React from "react"

import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { cn } from "@workspace/ui/lib/utils"

// Shared parts of the score and result cards ("Card/Metric/*" in Figma):
// the lavender glass shell, the header, the measures line, the "What … measures"
// disclosure and the loading blocks. The score, blood and marker cards build on these.

type ScoreCardShellProps = Omit<React.ComponentProps<typeof GlassCard>, "material"> & {
  className?: string
}

/** The card: lavender tinted glass, 20px corners, 20px padding, 16px between parts. */
function ScoreCardShell({ className, children, ...props }: ScoreCardShellProps) {
  return (
    <GlassCard
      material="tinted"
      data-slot="score-card"
      className={cn(
        "relative isolate flex w-full max-w-[382px] flex-col items-start gap-4 rounded-[20px] border border-white/90 bg-lavender p-5 font-app text-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.55),inset_0_-1px_0_rgb(255_255_255/0.05)] dark:border-white/10",
        className
      )}
      {...props}
    >
      {children}
    </GlassCard>
  )
}

type ScoreCardHeaderProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  /** Right-hand caption, usually the date. */
  date?: React.ReactNode
}

/** "Card/Metric/Header": 17px title, caption date on the right. */
function ScoreCardHeader({ title, date, className, ...props }: ScoreCardHeaderProps) {
  return (
    <div data-slot="score-card-header" className={cn("flex w-full items-baseline gap-2", className)} {...props}>
      <h3 className="min-w-0 flex-1 text-[17px] leading-[1.25] font-medium tracking-[-0.005em]">{title}</h3>
      {date ? <p className="shrink-0 text-[13px] leading-[1.3] whitespace-nowrap text-subtle">{date}</p> : null}
    </div>
  )
}

/** Caption line in the secondary text colour ("Not a diagnosis."). */
function ScoreCardNote({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p data-slot="score-card-note" className={cn("w-full text-[13px] leading-[1.3] text-subtle", className)} {...props} />
  )
}

/** Body text, 15px. */
function ScoreCardText({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="score-card-text" className={cn("w-full text-[15px] leading-[1.35]", className)} {...props} />
}

/** A grey placeholder block for the loading state. */
function ScoreCardSkeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      aria-hidden
      data-slot="score-card-skeleton"
      className={cn(
        "animate-pulse rounded-full bg-foreground/10 motion-reduce:animate-none dark:bg-white/10",
        className
      )}
      {...props}
    />
  )
}

type ScoreCardMeasuresProps = Omit<React.ComponentProps<"button">, "children"> & {
  label?: React.ReactNode
  /** Text shown when the row is opened (clinician text). */
  children?: React.ReactNode
  defaultOpen?: boolean
}

/** "Card/Metric/Measures": a 44px row that opens a short explanation. */
function ScoreCardMeasures({
  label = "What it measures",
  children,
  defaultOpen = false,
  className,
  ...props
}: ScoreCardMeasuresProps) {
  const [open, setOpen] = React.useState(defaultOpen)
  const id = React.useId()
  return (
    <div data-slot="score-card-measures" className="w-full">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={children ? id : undefined}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "flex min-h-11 w-full items-center gap-2 rounded-lg py-2.5 text-left text-[15px] leading-[1.35] outline-none focus-visible:ring-2 focus-visible:ring-foreground",
          className
        )}
        {...props}
      >
        <span className="min-w-0 flex-1">{label}</span>
        <svg
          aria-hidden
          width={10}
          height={6}
          viewBox="0 0 10 6"
          className={cn("shrink-0 fill-none stroke-foreground transition-transform duration-150", open && "rotate-180")}
          strokeWidth={1.25}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M1 1l4 4 4-4" />
        </svg>
      </button>
      {children && open ? (
        <div id={id} className="pb-1 text-[13px] leading-[1.3] text-subtle">
          {children}
        </div>
      ) : null}
    </div>
  )
}

export {
  ScoreCardShell,
  ScoreCardHeader,
  ScoreCardNote,
  ScoreCardText,
  ScoreCardSkeleton,
  ScoreCardMeasures,
  type ScoreCardShellProps,
  type ScoreCardHeaderProps,
  type ScoreCardMeasuresProps,
}
