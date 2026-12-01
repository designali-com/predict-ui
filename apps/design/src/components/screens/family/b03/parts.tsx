"use client"

import * as React from "react"

import {
  AppProgress,
  ChatComposer,
  DialRing,
  FamilyRow,
  Greeting,
  PredictButton,
  RingPerson,
  RingStatus,
} from "@workspace/ui/predict/app"
import { cn } from "@workspace/ui/lib/utils"

import {
  ContactCard,
  FAMILY_ASSETS,
  FamilyCard,
  FamilyCardTitle,
  FamilyRing,
  FamilyScreen,
  FamilyTopBar,
  MessageThread,
  type ThreadMessage,
} from "../b01/parts"

// Shared parts of Family batch 3 (Figma "Proposed Family"): the step ring of
// the family challenge, the per-person progress rows, a ring with only the
// near family, Meera's home and the message page with a
// "Try again" reply.

/* ------------------------------------------------------------------------ */
/* Family challenge                                                         */
/* ------------------------------------------------------------------------ */

/** The 173px step ring: a lavender track, the violet arc from the top, a big value and a grey label. */
export function GoalRing({ value, label, progress }: { value: string; label: string; progress: number }) {
  const size = 172.8
  const stroke = 17
  const radius = (size - stroke) / 2
  const length = 2 * Math.PI * radius
  return (
    <div
      role="img"
      aria-label={`${value} ${label}`}
      className="relative mx-auto flex size-[172.8px] shrink-0 flex-col items-center justify-center"
    >
      <svg aria-hidden="true" viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 size-full -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" strokeWidth={stroke} className="stroke-lavender dark:stroke-white/15" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          strokeDasharray={`${(progress / 100) * length} ${length}`}
          className="stroke-brand dark:stroke-primary"
        />
      </svg>
      <span className="text-[41.76px] leading-[1.2] font-medium text-foreground">{value}</span>
      <span className="text-[15px] leading-[1.2] text-subtle">{label}</span>
    </div>
  )
}

/** "Meera 80%" with the violet bar, or "Priya / Taking part" without one. */
export function MemberProgress({
  name,
  rank,
  value,
  status,
}: {
  name: string
  /** Place in the week, shown before the name when places are on. */
  rank?: number
  /** Percent of the person's own goal. Leave out for someone with nothing to show. */
  value?: number
  /** Grey text instead of a percent ("Taking part"). */
  status?: string
}) {
  return (
    <div role="listitem" className={cn("flex w-full flex-col justify-center gap-1.5", value === undefined && "min-h-[34px]")}>
      <div className="flex items-center gap-2.5 text-[15px] leading-[1.3]">
        <span className="min-w-0 flex-1 text-foreground">
          {rank !== undefined ? <span className="me-3 tabular-nums">{rank}</span> : null}
          {name}
        </span>
        <span className="shrink-0 text-subtle">{value !== undefined ? `${value}%` : status}</span>
      </div>
      {value !== undefined ? <AppProgress value={value} aria-label={`${name}, ${value}% of their goal`} /> : null}
    </div>
  )
}

/** The Family ring card's frame on the challenge pages: title and grey line. */
export function ChallengeCard({
  title,
  lead,
  className,
  children,
}: {
  title: React.ReactNode
  lead: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  return (
    <FamilyCard className={cn("top-[149px] gap-3", className)}>
      <FamilyCardTitle>{title}</FamilyCardTitle>
      <p className="text-[15px] leading-[1.3] text-subtle">{lead}</p>
      {children}
    </FamilyCard>
  )
}

/* ------------------------------------------------------------------------ */
/* Ring with the near family only                                           */
/* ------------------------------------------------------------------------ */

/** The dial ring with one person in the middle and only the two nearest beside them. */
export function NearFamilyRing({
  center,
  sides,
  title,
  description,
}: {
  center: { name: string; src: string }
  sides: { name: string; src: string; step: number }[]
  title: React.ReactNode
  description: React.ReactNode
}) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] overflow-hidden">
      <DialRing />
      <div className="pointer-events-auto">
        {sides.map((person, index) => (
          <RingPerson
            key={index}
            step={person.step}
            name={person.name}
            src={person.src}
            className="size-12 rounded-full border border-[#e2e2e2] bg-background p-[3px] dark:border-white/15"
          />
        ))}
        <RingPerson step={0} name={center.name} src={center.src} className="size-12 rounded-full bg-lavender p-1" />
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
/* Meera's home                                                             */
/* ------------------------------------------------------------------------ */

/**
 * Family home on Meera's phone: Rohan in the middle of the ring, "Rohan sees 2
 * things", who can see her (Pause, Change) and Say hello to Rohan.
 */
export function MeeraHome({ onPause, children }: { onPause?: () => void; children?: React.ReactNode }) {
  return (
    <FamilyScreen>
      <FamilyRing
        large
        center={{ name: "Rohan", src: FAMILY_ASSETS.manLarge }}
        title="Rohan sees 2 things"
        description="Mood, steps and activity"
      />
      <Greeting name="Meera" avatarSrc={FAMILY_ASSETS.meeraLarge} className="absolute inset-x-0 top-0" />

      <FamilyCard className="top-[335px] gap-3">
        <FamilyCardTitle>Who can see me</FamilyCardTitle>
        <div role="list" aria-label="Who can see me">
          <FamilyRow title="Rohan" status="Looked today, 9:02 am" />
        </div>
        <div className="flex gap-2.5">
          <PredictButton variant="accent" className="flex-1 text-[15px] leading-5" onClick={onPause}>
            Pause
          </PredictButton>
          <PredictButton variant="accent" className="flex-1 text-[15px] leading-5">
            Change
          </PredictButton>
        </div>
      </FamilyCard>

      <FamilyCard className="top-[548px] gap-3">
        <div role="list" aria-label="Family">
          <FamilyRow title="Rohan, son" status="Nothing shared yet" className="h-[37px] py-0" />
        </div>
        <PredictButton block>Say hello to Rohan</PredictButton>
      </FamilyCard>

      {children}
    </FamilyScreen>
  )
}

/* ------------------------------------------------------------------------ */
/* Messages                                                                 */
/* ------------------------------------------------------------------------ */

/**
 * The message page with Meera after a message did not go: the thread, one
 * reply button ("Try again") and the composer.
 */
export function RetryMessageScreen({ initial, failed }: { initial: ThreadMessage[]; failed: ThreadMessage }) {
  const [messages, setMessages] = React.useState(initial)
  const [pending, setPending] = React.useState<ThreadMessage | null>(failed)
  const [draft, setDraft] = React.useState("")

  const thread = pending ? [...messages, pending] : messages
  const retry = () => {
    if (!pending) return
    setMessages((list) => [...list, { ...pending, time: "Sent, 7:43 pm" }])
    setPending(null)
  }
  const send = (text: string) => {
    const value = text.trim()
    if (!value) return
    setMessages((list) => [...list, { from: "mine", text: value, time: "Sent, 7:43 pm" }])
    setDraft("")
  }

  return (
    <FamilyScreen>
      <FamilyTopBar />
      <ContactCard />
      <MessageThread messages={thread} className="top-[232px] left-6 w-[354px]" />
      {pending ? (
        <div className="absolute top-[652px] left-[27px] z-10 w-[349px]">
          <PredictButton variant="accent" block className="text-[15px] leading-5" onClick={retry}>
            Try again
          </PredictButton>
        </div>
      ) : null}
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
