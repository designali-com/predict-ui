"use client"

import * as React from "react"
import { cn } from "@workspace/ui/lib/utils"

import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { GlassLayer } from "@workspace/ui/components/liquid-glass/glass-layer"
import { GlassSelect, type GlassSelectOption } from "@workspace/ui/components/liquid-glass/glass-select"
import { AppGlassBar, AppGlassCircle } from "@workspace/ui/predict/app/app-glass"
import { BackButton, VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { CardHeading, DetailCard, DetailCardAction, DetailCardText } from "@workspace/ui/predict/app/care"
import { ChatComposer, ChatThreadHeader } from "@workspace/ui/predict/app/chat"
import {
  BloodTestIcon,
  ClockIcon,
  GridIcon,
  PredictMark,
  TodayIcon,
  TwinIcon,
} from "@workspace/ui/predict/app/icons"
import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile, PersonAvatar } from "@workspace/ui/predict/app/person-avatar"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"

// Shared parts of the "Proposed Care and You" frames (batch b01): the page with
// the back button, Rohan's photo and the dock; the glass card the page sits in;
// the Care team list; the "Book a visit" glass sheet; and the Dr. Mehta thread.

/* -------------------------------------------------------------------------- */
/* Dock                                                                        */
/* -------------------------------------------------------------------------- */

const pillShadow = "shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]"

/**
 * The dock of these frames. Today is a lavender pill (where you came from);
 * `active` says which end circle holds the violet disc: the everything menu
 * (Care pages) or Ask PREDICT (the doctor thread).
 */
export function CareDock({ active = "menu" }: { active?: "menu" | "ask" }) {
  const disc = cn(
    "relative flex size-12 items-center justify-center rounded-full bg-brand text-white",
    pillShadow
  )
  return (
    <nav
      aria-label="Main"
      className="absolute bottom-5 left-1/2 z-40 flex h-[60px] w-[311px] -translate-x-1/2 items-center justify-between"
    >
      <AppGlassCircle
        aria-label="Everything"
        aria-current={active === "menu" ? "page" : undefined}
        className="bg-white/90 dark:bg-white/10"
      >
        {active === "menu" ? (
          <span data-glass-host="" className={disc}>
            <GlassLayer material="tinted" />
            <GridIcon className="relative text-white" />
          </span>
        ) : (
          <GridIcon />
        )}
      </AppGlassCircle>

      <AppGlassBar className="flex h-[60px] w-[181px] items-center justify-center gap-[5px] bg-white/90 pr-3.5 pl-3 dark:bg-white/10">
        <button
          type="button"
          aria-label="Today"
          className={cn(
            "flex h-12 items-center justify-center gap-1 rounded-full bg-lavender px-[18px] text-base leading-6 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
            pillShadow
          )}
        >
          <span>Today</span>
          <TodayIcon filled />
        </button>
        <button
          type="button"
          aria-label="Twin"
          className="flex h-10 items-center justify-center rounded-full px-4 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <TwinIcon />
        </button>
      </AppGlassBar>

      <AppGlassCircle
        aria-label="Ask PREDICT"
        aria-current={active === "ask" ? "page" : undefined}
        className="bg-white/90 dark:bg-white/10"
      >
        {active === "ask" ? (
          <span data-glass-host="" className={disc}>
            <GlassLayer material="tinted" />
            <PredictMark className="relative h-[20px] w-[18px] text-white" />
          </span>
        ) : (
          <PredictMark className="h-[20px] w-[18px] text-foreground" />
        )}
      </AppGlassCircle>
    </nav>
  )
}

/* -------------------------------------------------------------------------- */
/* Page                                                                        */
/* -------------------------------------------------------------------------- */

/** Rohan's 60px photo at the top right. */
export function RohanAvatar({ className }: { className?: string }) {
  return (
    <PersonAvatar
      name="Rohan"
      src={APP_ASSETS.avatarRohan}
      size="lg"
      className={cn("absolute top-[51px] right-[47px] z-20", className)}
    />
  )
}

/**
 * A Care page: the violet band at the bottom, the back button and Rohan's photo
 * at the top, the dock. `children` sit on top (the card at y = 153, sheets).
 */
export function CareScene({
  children,
  dock = "menu",
  header = true,
}: {
  children: React.ReactNode
  dock?: "menu" | "ask" | false
  header?: boolean
}) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" fadeHeight={100} />
      {header ? (
        <>
          <BackButton className="absolute top-[59px] left-[37px] z-20 size-11" />
          <RohanAvatar />
        </>
      ) : null}
      {children}
      {dock ? <CareDock active={dock} /> : null}
    </Screen>
  )
}

/** The glass card a Care page sits in: 346 wide, 32px corners, the violet inner glow. */
export function CareCard({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof GlassCard>, "children"> & { children: React.ReactNode }) {
  return (
    <GlassCard
      tint={0.55}
      className={cn(
        "absolute top-[153px] left-1/2 flex w-[346px] -translate-x-1/2 flex-col items-start gap-[19px] rounded-[32px] bg-lavender/20 p-6",
        className
      )}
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

/** The violet 290px action at the foot of a Care card. */
export function CardAction({ className, ...props }: React.ComponentProps<typeof PredictButton>) {
  return <PredictButton className={cn("w-[290px] self-start", className)} {...props} />
}

/** 13px grey note in a card or sheet. */
export function CareNote({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("w-full text-[13px] leading-[1.25] text-subtle", className)} {...props} />
}

/** A lavender detail card with an optional corner action ("Edit", "Change"). */
export function NoteCard({
  title,
  action,
  children,
  className,
}: {
  title: React.ReactNode
  action?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <DetailCard
      title={title}
      action={action ? <DetailCardAction>{action}</DetailCardAction> : undefined}
      className={className}
    >
      <DetailCardText>{children}</DetailCardText>
    </DetailCard>
  )
}

/* -------------------------------------------------------------------------- */
/* Care team                                                                   */
/* -------------------------------------------------------------------------- */

export function DoctorRow({
  letter,
  name,
  lines,
}: {
  letter: string
  name: string
  lines: string[]
}) {
  return <ListRow leading={<IconTile>{letter}</IconTile>} title={name} description={lines} />
}

export const MEHTA_LINES = ["Physician, Mehta Health", "Reg. no. 000000", "Read your 12 Nov report, 25 Nov"]
export const RAO_LINES = ["Nutrition, Mehta Health"]

/** "Care team": the two doctors, Blood test, My bookings and Book a visit. */
export function CareTeamCard() {
  return (
    <CareCard>
      <CardHeading title="Care team" description="Your doctors. Tap one to message." />
      <ListGroup className="w-full gap-[19px]">
        <DoctorRow letter="M" name="Dr. Mehta" lines={MEHTA_LINES} />
        <DoctorRow letter="R" name="Dr. Rao" lines={RAO_LINES} />
        <ListRow
          leading={
            <IconTile>
              <BloodTestIcon />
            </IconTile>
          }
          title="Blood test"
          meta="Book"
        />
        <ListRow
          leading={
            <IconTile>
              <ClockIcon />
            </IconTile>
          }
          title="My bookings"
          meta="2 coming up"
        />
      </ListGroup>
      <CardAction>Book a visit</CardAction>
    </CareCard>
  )
}

/* -------------------------------------------------------------------------- */
/* Book a visit sheet                                                          */
/* -------------------------------------------------------------------------- */

/**
 * The "Book a visit" sheet: a full-width glass card with 40px corners and a
 * violet grab handle, rising from below the screen to `top`.
 */
export function BookSheet({ top, children }: { top: number; children: React.ReactNode }) {
  return (
    <GlassCard
      tint={0.62}
      role="dialog"
      aria-label="Book a visit"
      className="absolute left-1/2 z-30 flex h-[760px] w-[401px] -translate-x-1/2 flex-col items-center gap-[15px] rounded-[40px] bg-lavender/20 px-[30px] py-5"
      style={{ top }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_30px_rgb(66_0_128/0.2)]"
      />
      <span aria-hidden className="h-[7px] w-[149px] shrink-0 rounded-full bg-brand/50" />
      <header className="flex w-full items-center justify-between">
        <h2 className="text-[21px] leading-[1.25] font-normal text-foreground">Book a visit</h2>
        <button
          type="button"
          className="flex h-11 items-center rounded-full px-1 text-[15px] leading-[1.25] text-subtle outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          Close
        </button>
      </header>
      {children}
    </GlassCard>
  )
}

/**
 * A pill picker in the sheet ("About: LDL in your 12 Nov report"), on
 * GlassSelect so its list swells out of the field. The label is for screen readers.
 */
export function SheetSelect({
  label,
  options,
  defaultValue,
  outlined = false,
}: {
  label: string
  options: GlassSelectOption[]
  defaultValue: string
  outlined?: boolean
}) {
  return (
    <GlassSelect
      label={label}
      options={options}
      defaultValue={defaultValue}
      className={cn(
        "w-full [&>*:first-child]:sr-only",
        "[&_[data-glass-host]]:bg-transparent [&_[data-glass-host]]:px-6 [&_[data-glass-host]]:text-sm [&_[data-glass-host]]:font-normal [&_[data-glass-host]]:text-foreground",
        outlined
          ? "[&_[data-glass-host]]:border-black/20 dark:[&_[data-glass-host]]:border-white/20"
          : "[&_[data-glass-host]]:border-black/5 dark:[&_[data-glass-host]]:border-white/10"
      )}
    />
  )
}

/** A pill field with an icon at the end that opens a picker ("Sun, 6 Dec" + calendar). */
export function SheetField({ value, icon, label }: { value: string; icon: React.ReactNode; label: string }) {
  return (
    <button
      type="button"
      aria-label={`${label}: ${value}`}
      className="flex h-12 w-full items-center justify-between rounded-full border border-black/20 px-6 text-sm leading-5 text-foreground outline-none hover:bg-white/30 focus-visible:ring-2 focus-visible:ring-brand/40 dark:border-white/20 dark:hover:bg-white/5"
    >
      <span>{value}</span>
      <span className="text-brand dark:text-primary [&_svg]:size-[18px]">{icon}</span>
    </button>
  )
}

/* -------------------------------------------------------------------------- */
/* Messages                                                                    */
/* -------------------------------------------------------------------------- */

/** The topic of a thread on lavender, 118px from the top ("Dr. Mehta", "Sleep last night"). */
export function ThreadHeader({ title }: { title: string }) {
  return (
    <ChatThreadHeader
      title={title}
      className="absolute top-[118px] left-[31px] z-10 w-[345px] bg-lavender shadow-none"
    />
  )
}

/** Add, type or speak, 730px from the top. */
export function ThreadComposer() {
  return <ChatComposer className="absolute top-[730px] left-[27px] z-20 w-[349px]" />
}

/** A message bubble with its line under it: mine on lavender at the end, theirs white at the start. */
export function Bubble({
  from,
  children,
  meta,
  failed = false,
}: {
  from: "me" | "them"
  children: React.ReactNode
  meta: React.ReactNode
  /** Not sent: a dashed violet edge and a violet note. */
  failed?: boolean
}) {
  return (
    <div className={cn("flex w-full flex-col gap-1.5", from === "me" ? "items-end" : "items-start")}>
      <div
        className={cn(
          "rounded-[20px] border px-4 py-3",
          from === "me"
            ? "bg-lavender"
            : "border-black/10 bg-background dark:border-white/15",
          from === "me" && (failed ? "border-dashed border-brand dark:border-primary" : "border-transparent")
        )}
      >
        <p className="w-[230px] text-base leading-[1.25] text-foreground">{children}</p>
      </div>
      {failed ? (
        <button
          type="button"
          className="text-xs leading-[1.25] font-medium text-brand outline-none hover:underline focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary"
        >
          {meta}
        </button>
      ) : (
        <p className="text-xs leading-[1.25] whitespace-nowrap text-subtle">{meta}</p>
      )}
    </div>
  )
}

/** The doctor thread: back button, Rohan, header, the 112 line, then the messages. */
export function DoctorThread({ children, top }: { children: React.ReactNode; top: number }) {
  return (
    <CareScene dock="ask" header={false}>
      <BackButton className="absolute top-[61px] left-[39px] z-20" />
      <RohanAvatar className="right-auto left-[295px]" />
      <ThreadHeader title="Dr. Mehta" />
      <p className="absolute top-[208px] left-[121px] w-[161px] text-[13px] leading-[1.25] text-subtle">
        If this is an emergency, call 112.
      </p>
      <div
        className="absolute bottom-[152px] left-[31px] flex w-[340px] flex-col gap-3.5 overflow-y-auto [scrollbar-width:none]"
        style={{ top }}
      >
        {children}
      </div>
      <ThreadComposer />
    </CareScene>
  )
}

/** The first two messages of the Dr. Mehta thread. */
export function EarlierMessages() {
  return (
    <>
      <Bubble from="me" meta="Sent, Mon 4:02 pm">
        Can I move Thursday to the afternoon?
      </Bubble>
      <Bubble from="them" meta="Dr. Mehta, Tue 5:20 pm">
        Yes. Pick a time under My bookings.
      </Bubble>
    </>
  )
}
