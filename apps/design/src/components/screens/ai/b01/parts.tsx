"use client"

import * as React from "react"
import { CircleDashedIcon, MessageSquareTextIcon, MicIcon, VolumeXIcon } from "lucide-react"

import {
  ChatComposer,
  ChatIconButton,
  ChatModeSwitch,
  ChatSourceRow,
  ChatSourcesPanel,
  ChatThreadHeader,
  ChatTopBar,
  PredictButton,
  SurfaceCard,
  VioletBackdrop,
  type ChatMode,
} from "@workspace/ui/predict/app"
import { AppGlassBar, AppGlassCircle } from "@workspace/ui/predict/app/app-glass"
import {
  ChevronLeftIcon,
  GridIcon,
  PredictMark,
  TodayIcon,
  TwinIcon,
} from "@workspace/ui/predict/app/icons"
import { cn } from "@workspace/ui/lib/utils"

// Shared parts of the Ask PREDICT batch (Figma "Proposed AI"): the dock with
// Ask PREDICT selected, the orb, the chat chrome (top bar, thread header,
// thread, composer), the glow card inside a reply and the voice controls.

/* ------------------------------------------------------------------------ */
/* Chrome                                                                   */
/* ------------------------------------------------------------------------ */

/** The violet band at the bottom the dock sits on. */
export function AiBackdrop() {
  return <VioletBackdrop variant="fade" fadeHeight={100} />
}

/**
 * The dock while Ask PREDICT is open: Today is a lavender pill (where you came
 * from) and the Ask PREDICT circle holds the violet disc.
 */
export function AiDock() {
  return (
    <nav
      aria-label="Main"
      className="absolute bottom-5 left-1/2 z-40 flex h-[60px] w-[311px] -translate-x-1/2 items-center justify-between"
    >
      <AppGlassCircle aria-label="Everything" className="bg-white/90 dark:bg-white/10">
        <GridIcon />
      </AppGlassCircle>

      <AppGlassBar className="flex h-[60px] w-[181px] items-center justify-center gap-[5px] bg-white/90 pr-3.5 pl-3 dark:bg-white/10">
        <button
          type="button"
          className="relative flex h-12 items-center justify-center gap-1 rounded-full bg-lavender px-[18px] text-base leading-6 text-foreground shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)] outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <span>Today</span>
          <TodayIcon filled style={{ "--brand": "var(--lavender)" } as React.CSSProperties} />
        </button>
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

/** The dashed-circle button at the end of the top bar: a chat that is not kept. */
export function TemporaryChatButton() {
  return (
    <ChatIconButton aria-label="Temporary chat">
      <CircleDashedIcon size={20} strokeWidth={1} absoluteStrokeWidth />
    </ChatIconButton>
  )
}

/** Menu, the chat / voice / camera switch, and back (chat) or temporary chat (voice). */
export function AiTopBar({ mode = "chat" }: { mode?: ChatMode }) {
  return (
    <ChatTopBar
      className="absolute inset-x-0 top-0"
      center={<ChatModeSwitch defaultValue={mode} />}
      end={
        mode === "chat" ? (
          <ChatIconButton aria-label="Back">
            <ChevronLeftIcon />
          </ChatIconButton>
        ) : (
          <TemporaryChatButton />
        )
      }
    />
  )
}

/** The topic of the thread on lavender, 118px from the top. */
export function AiThreadHeader({ title }: { title: string }) {
  return (
    <ChatThreadHeader
      title={title}
      className="absolute top-[118px] left-[31px] z-10 w-[345px] bg-lavender shadow-none"
    />
  )
}

/** The scrolling thread under the header, above the composer. */
export function AiThread({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="ai-thread"
      className={cn(
        "absolute inset-x-0 top-[206px] bottom-[152px] overflow-y-auto px-7 pb-4 [scrollbar-width:none]",
        className
      )}
    >
      <div className="flex w-[346px] flex-col items-start gap-4" {...props} />
    </div>
  )
}

/** Add, type or speak, 730px from the top. */
export function AiComposer() {
  return <ChatComposer className="absolute top-[730px] left-[27px] z-20 w-[349px]" />
}

/** The whole chat chrome: top bar, header, composer, band and dock around a thread. */
export function ChatScreenChrome({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <AiBackdrop />
      <AiTopBar mode="chat" />
      <AiThreadHeader title={title} />
      {children}
      <AiComposer />
      <AiDock />
    </>
  )
}

/* ------------------------------------------------------------------------ */
/* Cards in a reply                                                         */
/* ------------------------------------------------------------------------ */

/** The lavender glow card inside a reply ("Your next step", "Saved to …"). */
export function ReplyCard({ className, ...props }: React.ComponentProps<typeof SurfaceCard>) {
  return (
    <SurfaceCard
      tone="glow"
      padding="lg"
      className={cn("w-[311px] items-start gap-[17px] rounded-[32px]", className)}
      {...props}
    />
  )
}

/** The small grey label at the top of a reply card. */
export function ReplyCardLabel({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("w-full text-sm leading-[18px] text-foreground/75", className)} {...props} />
}

/** "Your next step": ask the clinician, and any more actions under it. */
export function NextStepCard({ actions }: { actions: { label: string; primary?: boolean }[] }) {
  return (
    <ReplyCard>
      <ReplyCardLabel>Your next step</ReplyCardLabel>
      {actions.map(({ label, primary }) => (
        <PredictButton
          key={label}
          variant={primary ? "primary" : "soft"}
          block
          className="px-2 text-sm leading-6"
        >
          {label}
        </PredictButton>
      ))}
    </ReplyCard>
  )
}

/** The sources, opened: a glow card of source rows and how sure the answer is. */
export function SourcesPanel({
  rows,
  read,
  verdict,
  className,
}: {
  rows: { icon: React.ReactNode; title: string; source: string }[]
  read?: React.ReactNode
  verdict?: React.ReactNode
  className?: string
}) {
  return (
    <ChatSourcesPanel
      className={cn("w-[345px] gap-3 rounded-[32px] bg-lavender/20 p-6 shadow-surface", className)}
    >
      {rows.map((row) => (
        <ChatSourceRow key={row.title} icon={row.icon} title={row.title} source={row.source} className="py-0.5" />
      ))}
      {read || verdict ? (
        <div className="flex flex-col gap-1 px-3.5 pb-2 text-sm leading-[18px] text-foreground">
          {read ? <p className="opacity-70">{read}</p> : null}
          {verdict ? <p className="font-medium">{verdict}</p> : null}
        </div>
      ) : null}
    </ChatSourcesPanel>
  )
}

/* ------------------------------------------------------------------------ */
/* Orb                                                                      */
/* ------------------------------------------------------------------------ */

/**
 * The glowing orb with the PREDICT mark: the AI's presence on the home and
 * voice pages. Placed by its centre (`x`, `y`) in screen pixels.
 */
export function AiOrb({
  x = 201,
  y,
  width,
  height,
  markWidth,
  flipped = false,
  className,
}: {
  x?: number
  y: number
  width: number
  height: number
  markWidth: number
  /** The voice pages show the render turned half a turn. */
  flipped?: boolean
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute -translate-x-1/2 -translate-y-1/2", className)}
      style={{ left: x, top: y, width, height }}
    >
      <div
        className={cn(
          "absolute inset-0 overflow-hidden mix-blend-darken [mask-image:radial-gradient(closest-side,black_70%,transparent)] dark:mix-blend-normal",
          flipped && "rotate-180"
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/app/ai/b01/orb.png"
          alt=""
          className="absolute top-[-20.38%] left-[-27.48%] h-[136.15%] w-[156.29%] max-w-none"
        />
      </div>
      <PredictMark
        className="absolute top-1/2 left-1/2 h-auto -translate-x-1/2 -translate-y-1/2 text-brand"
        style={{ width: markWidth }}
      />
    </div>
  )
}

/* ------------------------------------------------------------------------ */
/* Voice                                                                    */
/* ------------------------------------------------------------------------ */

/** "• Listening": the voice state, centred at `top`. */
export function VoiceStatus({ label, top, className }: { label: string; top: number; className?: string }) {
  return (
    <p
      role="status"
      className={cn(
        "absolute left-1/2 flex -translate-x-1/2 items-center gap-2 text-sm leading-5 whitespace-nowrap text-foreground",
        className
      )}
      style={{ top }}
    >
      <span aria-hidden="true" className="size-[5px] rounded-full bg-brand dark:bg-primary" />
      {label}
    </p>
  )
}

/**
 * Show the words, the big stop (or speak) button, and mute. `state="idle"`
 * shows the microphone to speak again; otherwise the white stop square.
 */
export function VoiceControls({
  state = "active",
  onMain,
}: {
  state?: "active" | "idle"
  onMain?: () => void
}) {
  const [muted, setMuted] = React.useState(false)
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
        variant="primary"
        aria-label={state === "idle" ? "Speak" : "Stop"}
        onClick={onMain}
        className="absolute top-[636px] left-[145px] size-[112px] bg-brand/80 px-0"
      >
        {state === "idle" ? (
          <MicIcon className="size-[54px]" strokeWidth={1} />
        ) : (
          <span aria-hidden="true" className="relative size-9 rounded-[8px] bg-white" />
        )}
      </PredictButton>
      <PredictButton
        variant="soft"
        aria-label={muted ? "Unmute voice" : "Mute voice"}
        aria-pressed={muted}
        onClick={() => setMuted((m) => !m)}
        className={cn("absolute top-[672px] left-[285px] h-12 w-[50px] px-0", muted && "text-brand dark:text-primary")}
      >
        <VolumeXIcon size={24} strokeWidth={1} absoluteStrokeWidth />
      </PredictButton>
    </>
  )
}

/** The voice page chrome: band, top bar on voice, the controls and the dock. */
export function VoiceScreenChrome({
  state,
  onMain,
  children,
}: {
  state?: "active" | "idle"
  onMain?: () => void
  children: React.ReactNode
}) {
  return (
    <>
      <AiBackdrop />
      <AiTopBar mode="voice" />
      {children}
      <VoiceControls state={state} onMain={onMain} />
      <AiDock />
    </>
  )
}
