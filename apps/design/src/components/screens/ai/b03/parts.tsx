"use client"

import * as React from "react"
import { CircleDashedIcon, MessageCircleMoreIcon, MessageCirclePlusIcon, MicIcon, MoonIcon } from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"
import {
  ChatAiMessage,
  ChatCard,
  ChatComposer,
  ChatContextChip,
  ChatIconButton,
  ChatModeSwitch,
  ChatSourceRow,
  ChatSources,
  ChatSourcesPanel,
  ChatSourcesTrigger,
  ChatText,
  ChatThreadHeader,
  ChatTopBar,
  ChevronLeftIcon,
  GlassSurfaceCard,
  GridIcon,
  PredictButton,
  PredictMark,
  TodayIcon,
  TwinIcon,
  VioletBackdrop,
} from "@workspace/ui/predict/app"

import { AppGlassBar, AppGlassCircle } from "@workspace/ui/predict/app/app-glass"

import { Screen } from "../../screen"

// Shared parts of the "Proposed AI" (Ask PREDICT) frames in this batch: the chat
// page chrome (top bar, composer, dock with Ask PREDICT open), the lavender
// thread header, the violet-glow glass card, the home orb and the suggestion pills.

/* -------------------------------------------------------------------------- */
/* Dock with Ask PREDICT open                                                  */
/* -------------------------------------------------------------------------- */

/**
 * The dock as the AI frames draw it: Today held on lavender, and the Ask
 * PREDICT circle filled violet because it is the open page.
 */
function AiDock({ className }: { className?: string }) {
  return (
    <nav
      aria-label="Main"
      className={cn(
        "absolute bottom-5 left-1/2 z-40 flex h-[60px] w-[311px] -translate-x-1/2 items-center justify-between",
        className
      )}
    >
      <AppGlassCircle aria-label="Everything" className="bg-white/90 dark:bg-white/10">
        <GridIcon />
      </AppGlassCircle>

      <AppGlassBar className="flex h-[60px] w-[181px] items-center justify-center gap-[5px] bg-white/90 pr-3.5 pl-3 dark:bg-white/10">
        <PredictButton variant="soft" size="lg" className="gap-1 px-[18px] text-base leading-6">
          Today
          <TodayIcon filled />
        </PredictButton>
        <button
          type="button"
          aria-label="Twin"
          className="flex h-10 items-center justify-center rounded-full px-4 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <TwinIcon />
        </button>
      </AppGlassBar>

      <AppGlassCircle aria-label="Ask PREDICT" aria-current="page" className="bg-white/90 dark:bg-white/10">
        <span className="relative flex size-12 items-center justify-center rounded-full bg-brand text-white shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]">
          <PredictMark className="h-[20px] w-[18px]" />
        </span>
      </AppGlassCircle>
    </nav>
  )
}

/* -------------------------------------------------------------------------- */
/* Page chrome                                                                 */
/* -------------------------------------------------------------------------- */

/** The 48px back circle at the end of the AI top bar. */
function AiBackButton() {
  return (
    <ChatIconButton aria-label="Back">
      <ChevronLeftIcon strokeWidth={1} />
    </ChatIconButton>
  )
}

/** The AI home's end button: the dashed circle that opens past chats. */
function AiHistoryButton() {
  return (
    <ChatIconButton aria-label="Past chats">
      <CircleDashedIcon size={20} strokeWidth={1} absoluteStrokeWidth />
    </ChatIconButton>
  )
}

type AiScreenProps = {
  children: React.ReactNode
  /** Show the chat, voice, camera switch in the middle of the top bar. */
  modeSwitch?: boolean
  /** What sits at the end of the top bar. Defaults to the back circle. */
  end?: React.ReactNode
  /** Show the composer over the dock. */
  composer?: boolean
  /** The dock: Ask PREDICT open (default), or the plain kit dock passed in. */
  dock?: React.ReactNode
  /** The composer's field on grey, as the earlier "Answered again" frame draws it. */
  composerTone?: "plain" | "filled"
}

/** A chat page: top bar, content, the composer at y 730, and the dock. */
function AiScreen({
  children,
  modeSwitch = true,
  end,
  composer = true,
  dock,
  composerTone = "plain",
}: AiScreenProps) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" />
      <ChatTopBar center={modeSwitch ? <ChatModeSwitch /> : undefined} end={end ?? <AiBackButton />} />
      <div className="relative flex min-h-0 flex-1 flex-col overflow-y-auto px-[28px] pt-[15px] pb-[160px]">
        {children}
      </div>
      {composer ? (
        <ChatComposer
          className="absolute inset-x-[27px] top-[730px] z-30"
          inputProps={
            composerTone === "plain"
              ? { className: "bg-background shadow-none border border-black/5 dark:border-white/10 dark:bg-background" }
              : undefined
          }
        />
      ) : null}
      {dock ?? <AiDock />}
    </Screen>
  )
}

/** The thread's topic on solid lavender, as the newer AI frames draw it. */
function AiThreadHeader({ title, className }: { title: string; className?: string }) {
  return (
    <ChatThreadHeader
      title={title}
      className={cn("ms-[3px] w-[345px] bg-lavender shadow-none dark:shadow-none", className)}
    />
  )
}

/* -------------------------------------------------------------------------- */
/* Cards and buttons                                                           */
/* -------------------------------------------------------------------------- */

/** The violet-glow glass card: 32px corners, 24px padding, rows 12px apart. */
function AiGlassCard({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <GlassSurfaceCard className={cn("w-[345px] gap-3 rounded-[32px] bg-lavender/20 p-6 shadow-surface", className)}>
      {children}
    </GlassSurfaceCard>
  )
}

/** Two pill actions side by side, sharing the width. */
function AiButtonRow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("flex w-full items-start gap-2.5 [&>*]:min-w-0 [&>*]:flex-1", className)}>{children}</div>
}

/* -------------------------------------------------------------------------- */
/* The AI home                                                                 */
/* -------------------------------------------------------------------------- */

/** The iridescent orb with the PREDICT mark in it. */
function AiOrb() {
  return (
    <div aria-hidden className="relative mx-auto h-[203px] w-[236px]">
      <img
        src="/app/ai/b03/orb.png"
        alt=""
        className="absolute top-[-20.38%] left-[-27.48%] h-[136.15%] w-[156.29%] max-w-none mix-blend-darken dark:mix-blend-screen dark:invert dark:hue-rotate-180"
      />
      <PredictMark className="absolute top-1/2 left-1/2 h-[37px] w-[33px] -translate-x-1/2 -translate-y-1/2 text-brand dark:text-white" />
    </div>
  )
}

/** Chat, Voice, and the food log field under them: the AI home's actions. */
function AiHomeActions() {
  return (
    <div className="mx-auto flex w-[260px] flex-col gap-[11px]">
      <div className="flex gap-2">
        <PredictButton className="w-[127px]">
          Chat
          <MessageCirclePlusIcon size={18} strokeWidth={1.25} />
        </PredictButton>
        <PredictButton variant="soft" className="w-[125px] gap-1">
          Voice
          <MicIcon size={18} strokeWidth={1.25} />
        </PredictButton>
      </div>
      <button type="button" className="flex h-12 w-full items-center justify-center rounded-full bg-background px-6 text-sm leading-5 text-foreground/40 shadow-[inset_0_-1px_8px_rgb(0_0_0/0.1)] outline-none focus-visible:ring-2 focus-visible:ring-brand/40 dark:shadow-[inset_0_-1px_8px_rgb(255_255_255/0.1)]">
        Log your food
      </button>
    </div>
  )
}

/** A lavender pill: a chat-bubble icon, a title, a detail line or a date. */
function AiPill({
  title,
  description,
  date,
  className,
}: {
  title: React.ReactNode
  description?: React.ReactNode
  date?: React.ReactNode
  className?: string
}) {
  return (
    <button
      type="button"
      className={cn(
        "flex h-[65px] w-full items-center gap-[11px] rounded-[32px] bg-lavender/64 ps-[15px] pe-[18px] text-start outline-none transition-colors hover:bg-lavender focus-visible:ring-2 focus-visible:ring-brand/40",
        className
      )}
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-black/10 text-foreground dark:border-white/15">
        <MessageCircleMoreIcon size={20} strokeWidth={1} absoluteStrokeWidth />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-base leading-5 text-foreground">{title}</span>
        {description ? <span className="truncate text-xs leading-5 text-foreground/60">{description}</span> : null}
      </span>
      {date ? <span className="shrink-0 text-xs leading-5 text-foreground">{date}</span> : null}
    </button>
  )
}

/* -------------------------------------------------------------------------- */
/* Answered again                                                              */
/* -------------------------------------------------------------------------- */

/**
 * An open question picked up again once there is enough data: the context
 * chip, the new answer, its sources, and the offer to close the question.
 * `card="glass"` is the violet-glow glass card, `"white"` the kit's chat card.
 */
function AnsweredAgainThread({ card = "glass" }: { card?: "glass" | "white" }) {
  const done = (
    <>
      <p className="text-sm leading-[18px] text-foreground/75">Done with this question?</p>
      <PredictButton variant="soft" block className="text-[15px]">
        Close this question
      </PredictButton>
    </>
  )
  return (
    <div className="mt-[23px] flex flex-col items-start gap-4">
      <ChatContextChip label="From your open question, 25 Nov" />
      <ChatAiMessage>
        <ChatSources className="flex w-full flex-col items-start gap-3">
          <ChatText>
            You now have 28 nights on this watch, so this is your usual range. That night still stands out: 40 min
            under it. I still can&apos;t tell why.
          </ChatText>
          <ChatSourcesTrigger>Apple Watch, 28 nights</ChatSourcesTrigger>
          <ChatSourcesPanel>
            <ChatSourceRow
              icon={<MoonIcon size={18} strokeWidth={1.25} />}
              title="Sleep, 28 nights"
              source="Apple Watch"
            />
          </ChatSourcesPanel>
        </ChatSources>
        {card === "glass" ? (
          <AiGlassCard className="w-[311px]">{done}</AiGlassCard>
        ) : (
          <ChatCard>{done}</ChatCard>
        )}
      </ChatAiMessage>
    </div>
  )
}

export {
  AnsweredAgainThread,
  AiBackButton,
  AiButtonRow,
  AiDock,
  AiGlassCard,
  AiHistoryButton,
  AiHomeActions,
  AiOrb,
  AiPill,
  AiScreen,
  AiThreadHeader,
}
