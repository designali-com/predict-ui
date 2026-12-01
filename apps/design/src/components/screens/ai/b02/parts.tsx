"use client"

import * as React from "react"

import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import {
  ChatAiMessage,
  ChatSources,
  ChatSourcesTrigger,
  ChatText,
  ChatUserMessage,
  PredictButton,
} from "@workspace/ui/predict/app"
import { ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import { cn } from "@workspace/ui/lib/utils"

import { ReplyCard } from "../b01/parts"

// Shared parts of Ask PREDICT batch 2 (Figma "Proposed AI"): the floating glass
// card over the thread, its pair of actions, Dr. Mehta's card, the "I can help
// with" options and the two threads these frames repeat.

/* ------------------------------------------------------------------------ */
/* Floating glass card                                                      */
/* ------------------------------------------------------------------------ */

/** The glass card that floats over the thread (345 wide, 32px corners, violet inner glow). */
export function FloatingCard({
  top,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof GlassCard>, "children"> & { top: number; children: React.ReactNode }) {
  return (
    <GlassCard
      tint={0.6}
      className={cn(
        "absolute left-1/2 z-30 flex w-[345px] -translate-x-1/2 flex-col items-start gap-3 rounded-[32px] bg-lavender/20 p-6",
        className
      )}
      style={{ top }}
      {...props}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_30px_rgb(66_0_128/0.2)]"
      />
      {children}
    </GlassCard>
  )
}

/** Bold title of a floating card ("No speech heard", 16px; `size="lg"` is 22px). */
export function FloatingCardTitle({
  size = "md",
  className,
  ...props
}: React.ComponentProps<"h2"> & { size?: "md" | "lg" }) {
  return (
    <h2
      className={cn(
        "relative font-medium text-foreground",
        size === "md" ? "text-base leading-[21px]" : "text-[22px] leading-[29px]",
        className
      )}
      {...props}
    />
  )
}

/** Body text of a floating card. */
export function FloatingCardText({
  size = "md",
  className,
  ...props
}: React.ComponentProps<"p"> & { size?: "md" | "sm" }) {
  return (
    <p
      className={cn(
        "relative w-full text-foreground/80",
        size === "md" ? "text-base leading-[22px]" : "text-sm leading-[19px]",
        className
      )}
      {...props}
    />
  )
}

/** Two side-by-side actions: the main one on the start, the other on lavender. */
export function CardActions({
  primary,
  secondary,
  primaryVariant = "primary",
}: {
  primary: string
  secondary: string
  /** "muted" is the grey Continue that waits for the switch. */
  primaryVariant?: "primary" | "muted"
}) {
  return (
    <div className="relative flex w-full gap-2.5">
      {primaryVariant === "primary" ? (
        <PredictButton className="flex-1 text-[15px]">{primary}</PredictButton>
      ) : (
        <PredictButton
          variant="ghost"
          disabled
          className="flex-1 bg-[#efefef] text-[15px] text-foreground/70 shadow-[inset_0_-1px_8px_rgb(0_0_0/0.1)] disabled:opacity-100 data-[disabled]:opacity-100 dark:bg-white/10"
        >
          {primary}
        </PredictButton>
      )}
      <PredictButton variant="soft" className="flex-1 text-[15px]">
        {secondary}
      </PredictButton>
    </div>
  )
}

/* ------------------------------------------------------------------------ */
/* Dr. Mehta                                                                */
/* ------------------------------------------------------------------------ */

/** "M" on lavender, Dr. Mehta, the practice and registration. */
export function DoctorRow({ className }: { className?: string }) {
  return (
    <ListRow
      static
      leading={<IconTile>M</IconTile>}
      title="Dr. Mehta"
      description={["Physician, Mehta Health", "Reg. no. 000000"]}
      className={cn("relative py-2 [&_span.text-subtle]:text-foreground", className)}
    />
  )
}

/** The next visit, under the doctor, lined up with the name. */
export function NextVisit() {
  return <p className="w-full ps-[60px] pb-1.5 text-sm leading-[19px] text-foreground/80">Thu, 3 Dec, 10:30 am, video</p>
}

/** The glow card inside a reply with Dr. Mehta at the top. */
export function DoctorCard({ className, children }: { className?: string; children?: React.ReactNode }) {
  return (
    <ReplyCard className={cn("gap-3", className)}>
      <DoctorRow />
      {children}
    </ReplyCard>
  )
}

/* ------------------------------------------------------------------------ */
/* Threads                                                                  */
/* ------------------------------------------------------------------------ */

/** "I can help with" and the two things Predict can do instead. */
export function HelpOptions() {
  return (
    <>
      <ChatText tone="muted">I can help with</ChatText>
      {["Show my vitamin D results", "Explain what the test measures"].map((label) => (
        <PredictButton
          key={label}
          variant="ghost"
          block
          className="border-black/10 text-[15px] text-foreground/80 dark:border-white/15"
        >
          {label}
        </PredictButton>
      ))}
    </>
  )
}

/** The question asked in every vitamin D frame. */
export function VitaminQuestion() {
  return (
    <ChatUserMessage time="10:40 am" className="[&>p]:w-[272px]">
      Should I take my vitamin D twice a week?
    </ChatUserMessage>
  )
}

/** The sleep question and its answer, with the sources still closed. */
export function SleepThread() {
  return (
    <>
      <ChatUserMessage time="2:10 pm">Why was my sleep short?</ChatUserMessage>
      <ChatAiMessage>
        <ChatText>
          7 h 40 m asleep last night, 40 min under your usual. HRV (SDNN) was 62 ms. I can&apos;t tell why from this.
        </ChatText>
        <ChatSources>
          <ChatSourcesTrigger>Apple Watch, last night</ChatSourcesTrigger>
        </ChatSources>
      </ChatAiMessage>
    </>
  )
}
