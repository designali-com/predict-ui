"use client"

import * as React from "react"

import {
  BackButton,
  ChatComposer,
  ConfirmationHero,
  ConfirmationText,
  DialRing,
  PersonAvatar,
  PredictButton,
  RingPerson,
  RingStatus,
  ShareStrip,
  SurfaceCard,
  VioletBackdrop,
} from "@workspace/ui/predict/app"
import { AppDock } from "@workspace/ui/predict/app/app-dock"
import { AppGlassBar, AppGlassCircle } from "@workspace/ui/predict/app/app-glass"
import { ChevronRightIcon, GridIcon, PredictMark, TodayIcon, TwinIcon } from "@workspace/ui/predict/app/icons"
import { GlassLayer } from "@workspace/ui/components/liquid-glass/glass-layer"
import { cn } from "@workspace/ui/lib/utils"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"

// Shared parts of the Family batch (Figma "Proposed Family"): the page chrome
// (back button, strip, avatar, dock), the family ring, the glow cards, the
// confirmation layout and the message thread with Meera.

/* ------------------------------------------------------------------------ */
/* People                                                                   */
/* ------------------------------------------------------------------------ */

export const FAMILY_ASSETS = {
  meera: "/app/family/b01/avatar-meera.png",
  meeraLarge: "/app/family/b01/avatar-meera-lg.png",
  man: "/app/family/b01/avatar-man.png",
  manLarge: "/app/family/b01/avatar-man-lg.png",
} as const

/* ------------------------------------------------------------------------ */
/* Page chrome                                                              */
/* ------------------------------------------------------------------------ */

/**
 * The dock of the Family screens. `menu` (the default) shows the everything
 * menu pressed and Today in lavender, as when Family was opened from the menu.
 * `plain` is the kit's dock with nothing selected.
 */
export function FamilyDock({ variant = "menu" }: { variant?: "menu" | "plain" }) {
  if (variant === "plain") return <AppDock />
  return (
    <nav
      aria-label="Main"
      className="absolute bottom-5 left-1/2 z-40 flex h-[60px] w-[311px] -translate-x-1/2 items-center justify-between"
    >
      <AppGlassCircle aria-label="Everything" aria-expanded className="bg-white/90 dark:bg-white/10">
        <span
          data-glass-host=""
          className="relative flex size-12 items-center justify-center rounded-full bg-brand text-white shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]"
        >
          <GlassLayer material="tinted" />
          <GridIcon />
        </span>
      </AppGlassCircle>

      <AppGlassBar className="flex h-[60px] w-[181px] items-center justify-center gap-[5px] bg-white/90 pr-3.5 pl-3 dark:bg-white/10">
        <button
          type="button"
          aria-label="Today"
          className="flex h-12 items-center justify-center gap-1 rounded-full bg-lavender px-[18px] text-base leading-6 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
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

      <AppGlassCircle aria-label="Ask PREDICT" className="bg-white/90 dark:bg-white/10">
        <PredictMark className="h-[20px] w-[18px] text-foreground" />
      </AppGlassCircle>
    </nav>
  )
}

/** A Family screen: white page, the violet band at the bottom and the dock. */
export function FamilyScreen({
  dock = "menu",
  children,
}: {
  dock?: "menu" | "plain"
  children: React.ReactNode
}) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" />
      {children}
      <FamilyDock variant={dock} />
    </Screen>
  )
}

/**
 * The row at y = 51: the back button, an optional lavender strip ("Rohan sees
 * nothing yet") and whose phone it is (Rohan's or Meera's photo).
 */
export function FamilyTopBar({
  owner = "rohan",
  strip,
  back = true,
}: {
  owner?: "rohan" | "meera"
  strip?: React.ReactNode
  back?: boolean
}) {
  return (
    <div className="absolute inset-x-0 top-[51px] z-20 flex h-[60px] items-center gap-3 pr-[47px] pl-[37px]">
      {back ? <BackButton className="size-11" /> : <span className="size-11" />}
      <div className="flex min-w-0 flex-1 justify-center">{strip ? <ShareStrip>{strip}</ShareStrip> : null}</div>
      {owner === "rohan" ? (
        <PersonAvatar name="Rohan" src={APP_ASSETS.avatarRohan} size="lg" ring />
      ) : (
        <PersonAvatar name="Meera" src={FAMILY_ASSETS.meeraLarge} size="lg" ring />
      )}
    </div>
  )
}

/* ------------------------------------------------------------------------ */
/* Cards                                                                    */
/* ------------------------------------------------------------------------ */

/** "Card": lavender at 20% with the violet inner glow, 32px corners, 346 wide. */
export function FamilyCard({ className, ...props }: React.ComponentProps<typeof SurfaceCard>) {
  return (
    <SurfaceCard
      tone="glow"
      padding="none"
      className={cn(
        "absolute left-1/2 z-10 w-[346px] -translate-x-1/2 items-stretch rounded-[32px] p-6 backdrop-blur-xl",
        className
      )}
      {...props}
    />
  )
}

/** The 21px title of a family card. */
export function FamilyCardTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return <h2 className={cn("text-[21px] leading-[1.3] text-foreground", className)} {...props} />
}

/** Grey 15px line under a card title. */
export function FamilyCardText({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-[15px] leading-[1.3] text-subtle", className)} {...props} />
}

/* ------------------------------------------------------------------------ */
/* The family ring                                                          */
/* ------------------------------------------------------------------------ */

type RingMember = { name: string; src: string; step: number }

const RING_SIDES: RingMember[] = [
  { name: "Family member", src: FAMILY_ASSETS.man, step: -2.35 },
  { name: "Meera", src: FAMILY_ASSETS.meera, step: -1.2 },
  { name: "Priya", src: FAMILY_ASSETS.meera, step: 1.22 },
  { name: "Family member", src: FAMILY_ASSETS.man, step: 2.35 },
]

/** The dial ring with the family on it and the status under it. */
export function FamilyRing({
  center,
  large = false,
  title,
  description,
}: {
  center: { name: string; src: string }
  /** The 86px disc of Meera's phone instead of the 48px one. */
  large?: boolean
  title: React.ReactNode
  description: React.ReactNode
}) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] overflow-hidden">
      <DialRing />
      <div className="pointer-events-auto">
        {RING_SIDES.map((person, index) => (
          <RingPerson
            key={index}
            step={person.step}
            name={person.name}
            src={person.src}
            className="size-12 rounded-full border border-[#e2e2e2] bg-background p-[3px] dark:border-white/15"
          />
        ))}
        <RingPerson
          step={0}
          name={center.name}
          src={center.src}
          className={cn("rounded-full bg-lavender", large ? "size-[86px] p-[5px]" : "size-12 p-1")}
        />
      </div>
      <RingStatus
        className="absolute top-[228px] left-1/2 -translate-x-1/2"
        title={<span className="mx-auto block w-[170px] text-xl">{title}</span>}
        description={description}
      />
    </div>
  )
}

/* ------------------------------------------------------------------------ */
/* Confirmation                                                             */
/* ------------------------------------------------------------------------ */

/** The centred disc, title, grey text and actions at y = 223. */
export function FamilyConfirmation({
  icon,
  title,
  text,
  children,
}: {
  icon: React.ReactNode
  title: React.ReactNode
  text: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="absolute inset-x-0 top-[223px] z-10 flex flex-col items-center gap-4 px-2.5">
      <ConfirmationHero icon={icon} title={title}>
        <ConfirmationText className="w-[310px] leading-[1.3]">{text}</ConfirmationText>
      </ConfirmationHero>
      <div className="flex w-[290px] flex-col gap-4">{children}</div>
    </div>
  )
}

/* ------------------------------------------------------------------------ */
/* Messages with Meera                                                      */
/* ------------------------------------------------------------------------ */

/** "Meera / Mother · Call >": the lavender contact card over the thread. */
export function ContactCard() {
  return (
    <button
      type="button"
      className="absolute top-[135px] left-7 z-10 flex h-[65px] w-[345px] items-center gap-2.5 rounded-[24px] bg-lavender px-[15px] text-start outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
    >
      <PersonAvatar name="Meera" src={FAMILY_ASSETS.meeraLarge} size="md" />
      <span className="flex min-w-0 flex-1 flex-col text-base leading-[1.2] text-foreground">
        <span>Meera</span>
        <span>Mother</span>
      </span>
      <span className="text-[15px] text-subtle">Call</span>
      <ChevronRightIcon className="me-1 text-faint" />
    </button>
  )
}

export type ThreadMessage = { from: "theirs" | "mine"; text: string; time: string }

/** One message: white with a hairline (theirs) or lavender on the right (mine). */
export function MessageBubble({ from, text, time }: ThreadMessage) {
  const mine = from === "mine"
  return (
    <div role="listitem" className={cn("flex w-full flex-col gap-1.5", mine ? "items-end" : "items-start")}>
      <p
        className={cn(
          "w-[264px] rounded-[20px] border px-4 py-3 text-base leading-[1.25] text-foreground",
          mine ? "border-transparent bg-lavender" : "border-black/10 bg-background dark:border-white/15"
        )}
      >
        {text}
      </p>
      <span className="text-[15px] leading-[1.25] text-subtle">{time}</span>
    </div>
  )
}

/** The thread under the contact card. */
export function MessageThread({ messages, className }: { messages: ThreadMessage[]; className?: string }) {
  return (
    <div
      role="list"
      aria-label="Messages with Meera"
      className={cn("absolute top-[215px] left-[37px] z-10 flex w-[328px] flex-col gap-3.5", className)}
    >
      {messages.map((message, index) => (
        <MessageBubble key={index} {...message} />
      ))}
    </div>
  )
}

export const FIRST_MESSAGE: ThreadMessage = { from: "theirs", text: "Reached home. Tea is on.", time: "Meera, 6:10 pm" }

/** The message page with Meera: contact card, thread, quick replies and the composer. */
export function MessageScreen({ initial }: { initial: ThreadMessage[] }) {
  const [messages, setMessages] = React.useState(initial)
  const [draft, setDraft] = React.useState("")
  const send = (text: string) => {
    const value = text.trim()
    if (!value) return
    setMessages((list) => [...list, { from: "mine", text: value, time: "Sent, 7:42 pm" }])
    setDraft("")
  }
  return (
    <FamilyScreen>
      <FamilyTopBar />
      <ContactCard />
      <MessageThread messages={messages} />
      <div className="absolute top-[652px] left-[27px] z-10 flex w-[349px] gap-2">
        {["Say hello", "Call me?"].map((reply) => (
          <PredictButton key={reply} variant="accent" size="lg" className="flex-1 text-[15px] leading-5" onClick={() => send(reply === "Say hello" ? "Hello" : reply)}>
            {reply}
          </PredictButton>
        ))}
      </div>
      <form
        className="absolute top-[715px] left-[27px] z-10 w-[349px]"
        onSubmit={(event) => {
          event.preventDefault()
          send(draft)
        }}
      >
        <ChatComposer
          placeholder="Message"
          inputProps={{
            value: draft,
            onChange: (event: React.ChangeEvent<HTMLInputElement>) => setDraft(event.target.value),
            className:
              "h-12 w-[236px] min-w-0 rounded-full border border-black/10 bg-background px-6 text-[15px] text-foreground outline-none placeholder:text-foreground/40 focus-visible:ring-2 focus-visible:ring-brand/30 dark:border-white/15",
          }}
        />
      </form>
    </FamilyScreen>
  )
}
