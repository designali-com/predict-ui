"use client"

import * as React from "react"

import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { HealthButton, type HealthButtonStyle } from "@workspace/ui/predict/health/health-button"
import { cn } from "@workspace/ui/lib/utils"

// "Card/Notice": one fact about the whole page (offline, didn't load, not
// synced, access off) with the one action that fixes it. A 20px glyph sits on
// the first line; the text carries the meaning. The body never repeats the
// button. It is a G2 glass panel on the lavender surface.

type NoticeKind =
  | "offline"
  | "server-error"
  | "not-synced"
  | "access-off"
  | "sync-failed"
  | "no-device"
  | "guardian-needed"
  | "syncing"

type NoticeCardProps = Omit<React.ComponentProps<"div">, "children"> & {
  kind?: NoticeKind
  /** Replaces the body sentence. */
  children?: React.ReactNode
  device?: string
  /** Last sync, on `not-synced`. */
  since?: string
  /** Time of the saved copy, on `offline`. */
  savedAt?: string
  /** The app whose access is off, on `access-off`. */
  app?: string
  /** Replaces the button label. `null` hides the button. */
  actionLabel?: React.ReactNode
  /** `glass` when the view already has another violet action. */
  actionVariant?: HealthButtonStyle
  onAction?: () => void
}

type GlyphName = "offline" | "alert" | "sync" | "lock" | "watch" | "people"

const glyphOf: Record<NoticeKind, GlyphName> = {
  offline: "offline",
  "server-error": "alert",
  "not-synced": "sync",
  "access-off": "lock",
  "sync-failed": "alert",
  "no-device": "watch",
  "guardian-needed": "people",
  syncing: "sync",
}

const actionOf: Record<NoticeKind, string | null> = {
  offline: null,
  "server-error": "Try again",
  "not-synced": "Sync now",
  "access-off": "Open settings",
  "sync-failed": "Try again",
  "no-device": "Connect a device",
  "guardian-needed": "Ask a guardian",
  syncing: null,
}

const nb = (text: string) => text.replace(/ /g, " ")

function bodyOf(kind: NoticeKind, device: string, since: string, savedAt: string, app: string) {
  switch (kind) {
    case "offline":
      return `You’re offline. Showing what was saved at ${savedAt}.`
    case "server-error":
      return `Today didn’t load, so nothing below is from today${nb(" yet.")}`
    case "not-synced":
      return `${device} hasn’t synced since ${nb(since)}.`
    case "access-off":
      return `${app} access is off, so no new readings${nb(" arrive.")}`
    case "sync-failed":
      return `The last sync didn’t finish, so the newest readings aren’t here${nb(" yet.")}`
    case "no-device":
      return `No device connected yet. Connect one to see your nights${nb(" here.")}`
    case "guardian-needed":
      return `Under 18: a parent or guardian agrees${nb(" first.")}`
    case "syncing":
      return `Syncing your ${device}.`
  }
}

function NoticeGlyph({ name, spin }: { name: GlyphName; spin?: boolean }) {
  return (
    <svg
      aria-hidden
      width={20}
      height={20}
      viewBox="0 0 20 20"
      className={cn(
        "shrink-0 fill-none stroke-subtle",
        spin && "animate-spin [animation-duration:1.6s] motion-reduce:animate-none"
      )}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === "offline" ? (
        <>
          <path d="M3.5 7.5a10 10 0 0 1 7-2.9" />
          <path d="M6 10.4a6 6 0 0 1 3-1.6" />
          <path d="M3 17 17 3" />
          <path d="M16.5 7.5a9.9 9.9 0 0 0-2-1.5" />
        </>
      ) : null}
      {name === "alert" ? (
        <>
          <circle cx={10} cy={10} r={7.25} />
          <path d="M10 6.5v4" />
          <path d="M10 13.4v.1" />
        </>
      ) : null}
      {name === "sync" ? (
        <>
          <path d="M16 8.5A6.2 6.2 0 0 0 4.7 6.3" />
          <path d="M4.5 3.5v3h3" />
          <path d="M4 11.5a6.2 6.2 0 0 0 11.3 2.2" />
          <path d="M15.5 16.5v-3h-3" />
        </>
      ) : null}
      {name === "lock" ? (
        <>
          <rect x={4.75} y={9} width={10.5} height={8} rx={1.5} />
          <path d="M7 9V6.5a3 3 0 0 1 6 0V9" />
        </>
      ) : null}
      {name === "watch" ? (
        <>
          <rect x={6.25} y={5.5} width={7.5} height={9} rx={2} />
          <path d="M8 5.5 8.5 2.75h3L12 5.5" />
          <path d="M8 14.5l.5 2.75h3l.5-2.75" />
        </>
      ) : null}
      {name === "people" ? (
        <>
          <circle cx={7.5} cy={6.5} r={2.5} />
          <path d="M2.75 16a4.75 4.75 0 0 1 9.5 0" />
          <circle cx={13.75} cy={8} r={2} />
          <path d="M14 12.25A3.75 3.75 0 0 1 17.25 16" />
        </>
      ) : null}
    </svg>
  )
}

function NoticeCard({
  kind = "server-error",
  children,
  device = "Apple Watch",
  since = "Wed 4 Nov",
  savedAt = "08:14",
  app = "Apple Health",
  actionLabel,
  actionVariant = "primary",
  onAction,
  className,
  ...props
}: NoticeCardProps) {
  const label = actionLabel === undefined ? actionOf[kind] : actionLabel
  const live = kind === "offline" || kind === "syncing"

  return (
    <GlassCard
      material="tinted"
      data-slot="notice-card"
      data-kind={kind}
      role={live ? "status" : "region"}
      aria-label={live ? undefined : "Notice"}
      className={cn(
        "relative isolate flex w-full max-w-[382px] flex-col items-start gap-4 rounded-[20px] border border-white/90 bg-lavender p-5 font-app text-foreground shadow-[0_10px_34px_-8px_rgb(11_6_17/0.18),inset_0_1px_0_rgb(255_255_255/0.55),inset_0_-1px_0_rgb(255_255_255/0.05)] dark:border-white/10 dark:shadow-[0_10px_34px_-8px_rgb(0_0_0/0.5)]",
        className
      )}
      {...props}
    >
      <div className="flex w-full items-start gap-3">
        <span className="flex h-[20.25px] items-center">
          <NoticeGlyph name={glyphOf[kind]} spin={kind === "syncing"} />
        </span>
        <p className="min-w-0 flex-1 text-[15px] leading-[1.35] break-words text-foreground">
          {children ?? bodyOf(kind, device, since, savedAt, app)}
        </p>
      </div>
      {label ? (
        <HealthButton variant={actionVariant} onClick={onAction} className="w-full">
          {label}
        </HealthButton>
      ) : null}
    </GlassCard>
  )
}

export { NoticeCard, type NoticeCardProps, type NoticeKind }
