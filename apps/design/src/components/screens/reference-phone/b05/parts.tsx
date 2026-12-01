"use client"

import * as React from "react"
import { MessageCircleMoreIcon, MessageSquareTextIcon, MicIcon, PhoneOffIcon } from "lucide-react"

import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import {
  ChatComposer,
  ChatModeSwitch,
  ChatThreadHeader,
  ChatTopBar,
  PersonAvatar,
  PredictButton,
  VioletBackdrop,
} from "@workspace/ui/predict/app"
import { ChatAvatar } from "@workspace/ui/predict/app/chat"
import { cn } from "@workspace/ui/lib/utils"

import { CardHead } from "../../app-map/b01/parts"
import { LavenderCard } from "../../app-map/b11/parts"
import { AiBackButton, AiDock } from "../../ai/b03/parts"
import { Screen } from "../../screen"

// Shared parts of reference phone batch 05. The Family panels reuse the app
// map's panel scene (back button, Rohan's photo, the dock with the menu open);
// the Ask PREDICT frames reuse the AI batches' orb, dock and buttons; the plain
// "Reference" pages (Voice, Wake word, Quick log) reuse the app map's white
// page, centred state, lavender cards and five-tab dock. Imported read-only.

export { FactCard, PanelScene } from "../../app-map/b03/parts"
export { ShareList } from "../../app-map/b15/parts"
export { Hairline, SwitchRow } from "../../app-map/b05/parts"
export { ChatBubble, CentredState, GoodToKnow, LavenderCard, MeasureList, WhitePage } from "../../app-map/b11/parts"
export { AiBackdrop, AiDock, AiOrb, TemporaryChatButton, VoiceStatus } from "../../ai/b01/parts"
export { AiBackButton, AiHomeActions, AiScreen } from "../../ai/b03/parts"

/* ------------------------------------------------------------ panel --- */

/**
 * The 381px glass panel at y = 151 over the panel scene: the 21px title, its
 * 12px line and the ↗ that opens the page, then its content at the bottom.
 */
export function OpenPanel({
  title,
  description,
  height,
  children,
}: {
  title: string
  description: string
  height: number
  children: React.ReactNode
}) {
  return (
    <GlassCard
      tint={0.55}
      aria-label={title}
      className="absolute top-[151px] left-1/2 flex w-[381px] -translate-x-1/2 flex-col items-stretch justify-between rounded-[40px] bg-lavender/20 px-[23px] py-[30px] shadow-surface"
      style={{ height }}
    >
      <div className="px-[7px]">
        <CardHead title={title} detail={description} open={`Open ${title.toLowerCase()}`} />
      </div>
      {children}
    </GlassCard>
  )
}

/* -------------------------------------------------------------- AI --- */

/** Menu, `center`, and `end` 48px in from the edges, 57px from the top. */
export function AiTopBar({ center, end }: { center?: React.ReactNode; end?: React.ReactNode }) {
  return <ChatTopBar className="absolute inset-x-0 top-0 px-12 pt-[57px]" center={center} end={end} />
}

/** Show as text, the big microphone, and end the voice chat in red. */
export function VoiceCallControls() {
  const [listening, setListening] = React.useState(true)
  return (
    <>
      <PredictButton
        variant="soft"
        aria-label="Show as text"
        className="absolute top-[672px] left-[67px] h-12 w-[50px] px-0"
      >
        <MessageSquareTextIcon size={20} strokeWidth={1} absoluteStrokeWidth />
      </PredictButton>
      <PredictButton
        aria-label={listening ? "Pause listening" : "Listen"}
        aria-pressed={listening}
        onClick={() => setListening((on) => !on)}
        className="absolute top-[636px] left-[145px] size-[112px] bg-brand/80 px-0"
      >
        <MicIcon className="size-[54px]" strokeWidth={1} />
      </PredictButton>
      <PredictButton
        variant="destructive"
        size="icon-lg"
        aria-label="End voice chat"
        className="absolute top-[672px] left-[285px] bg-destructive/80"
      >
        <PhoneOffIcon size={20} strokeWidth={1.25} absoluteStrokeWidth />
      </PredictButton>
    </>
  )
}

const whiteCard =
  "rounded-[24px] bg-background shadow-[inset_0_-1px_8px_rgb(0_0_0/0.1)] dark:shadow-[inset_0_-1px_8px_rgb(255_255_255/0.1)]"

/** A past chat: the bubble in a grey disc, the title, and when it was last used. */
export function PastChatRow({ title, time }: { title: string; time: string }) {
  return (
    <button
      type="button"
      className={cn(
        whiteCard,
        "flex h-[65px] w-[345px] items-center gap-[11px] ps-3.5 pe-[18px] text-start outline-none transition-colors hover:bg-tint focus-visible:ring-2 focus-visible:ring-brand/40"
      )}
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#efefef] text-foreground dark:bg-white/10">
        <MessageCircleMoreIcon size={20} strokeWidth={1} absoluteStrokeWidth />
      </span>
      <span className="min-w-0 flex-1 truncate text-base leading-5 text-foreground">{title}</span>
      <span className="shrink-0 text-xs leading-5 text-foreground">{time}</span>
    </button>
  )
}

/**
 * A chat thread page: the top bar on chat, the white thread header at y = 118,
 * the thread, and the composer at y = 730 over the dock.
 */
export function ThreadScreen({
  title,
  placeholder,
  children,
}: {
  title: string
  placeholder: string
  children: React.ReactNode
}) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" />
      <ChatTopBar center={<ChatModeSwitch />} end={<AiBackButton />} />
      <div className="relative flex min-h-0 flex-1 flex-col overflow-y-auto px-[31px] pt-[15px] pb-[160px] [scrollbar-width:none]">
        <ChatThreadHeader title={title} className="w-[345px] shrink-0" />
        {children}
      </div>
      <ChatComposer placeholder={placeholder} className="absolute inset-x-[27px] top-[730px] z-30" />
      <AiDock />
    </Screen>
  )
}

/** A line from Predict: the 20px mark, the text, its time at the end. */
export function ThreadAiLine({ time, children }: { time: string; children: React.ReactNode }) {
  return (
    <div className="flex w-[346px] items-end gap-3">
      <ChatAvatar className="mb-auto mt-[3px]" />
      <p className="w-[229px] text-base leading-5 text-foreground">{children}</p>
      <span className="ms-auto text-xs leading-5 text-foreground/60">{time}</span>
    </div>
  )
}

/** A line from a person: its time at the start, the text on the end, their photo after it. */
export function ThreadPersonLine({
  time,
  name,
  src,
  children,
}: {
  time: string
  name: string
  src: string
  children: React.ReactNode
}) {
  return (
    <div className="flex w-[346px] items-end">
      <span className="text-xs leading-5 text-foreground/60">{time}</span>
      <p className="ms-auto w-[195px] text-end text-base leading-5 text-foreground">{children}</p>
      <PersonAvatar name={name} src={src} className="ms-[15px] mb-auto size-5" />
    </div>
  )
}

/* -------------------------------------------------------- quick log --- */

/** What the person typed: a violet bubble on the end, 282px wide. */
export function SentBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex w-full justify-end">
      <p className="w-[282px] rounded-[20px] bg-brand p-3.5 text-[15px] leading-[21px] text-white">{children}</p>
    </div>
  )
}

/** The tinted pill to type into, with the violet microphone at the end. */
export function LogField({ placeholder }: { placeholder: string }) {
  return (
    <div className="flex w-full items-center gap-2.5 rounded-full border border-[#dadada] bg-tint px-4 py-3.5 focus-within:ring-2 focus-within:ring-brand/30 dark:border-white/10">
      <input
        aria-label={placeholder}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-[15px] leading-none text-foreground outline-none placeholder:text-subtle"
      />
      <button
        type="button"
        aria-label="Speak"
        className="-m-1 flex size-7 items-center justify-center rounded-full text-brand outline-none focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary"
      >
        <MicIcon className="size-5" strokeWidth={1.5} />
      </button>
    </div>
  )
}

/** A found food: the 17px name and its amount and energy, on lavender. */
export function FoodCard({ name, detail }: { name: string; detail: string }) {
  return (
    <LavenderCard padding="none" className="gap-1 p-[18px]">
      <h2 className="text-[17px] leading-[1.2] font-medium text-foreground">{name}</h2>
      <p className="text-sm leading-5 text-subtle">{detail}</p>
    </LavenderCard>
  )
}
