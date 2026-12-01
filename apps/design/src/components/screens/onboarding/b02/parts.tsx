"use client"

import * as React from "react"
import { ArrowLeftIcon, CornerDownLeftIcon, DeleteIcon, MicIcon, SmileIcon } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"

import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { AppDock } from "@workspace/ui/predict/app/app-dock"
import { BackButton, StatusBar, TopBar, VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { BodyHero, DialDay, Greeting } from "@workspace/ui/predict/app/body-hero"
import { PredictMark } from "@workspace/ui/predict/app/icons"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"

// Local parts shared by the b02 onboarding screens: the plain onboarding page
// (glow, status bar, back button, PREDICT mark), the Today page the last step
// lands on, and an iOS keyboard for the typing state.

/** Places its content centred on the 402px screen, `top` px from the top. */
export function At({
  top,
  className,
  style,
  ...props
}: React.ComponentProps<"div"> & { top: number }) {
  return (
    <div
      className={cn("absolute left-1/2 z-10 flex -translate-x-1/2 flex-col items-center text-center", className)}
      style={{ top, ...style }}
      {...props}
    />
  )
}

/** The 16px line under an onboarding title. */
export function Lead({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("w-[310px] text-base leading-[1.2] text-foreground", className)} {...props} />
}

/** The grey 14px line under the lead. */
export function Note({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("w-[310px] text-sm leading-[1.25] text-subtle", className)} {...props} />
}

/**
 * A plain onboarding page: the violet glow rising from the bottom, the status
 * bar, the back button and the PREDICT mark (`markTop` px from the top).
 */
export function OnboardingPage({
  back = true,
  markTop = 82,
  children,
}: {
  back?: boolean
  /** Top of the mark, or `null` for none. */
  markTop?: number | null
  children: React.ReactNode
}) {
  return (
    <Screen>
      <VioletBackdrop />
      <StatusBar />
      {back ? <TopBar start={<BackButton />} /> : null}
      {markTop !== null ? (
        <PredictMark
          className="absolute left-1/2 -translate-x-1/2 text-brand dark:text-primary"
          style={{ top: markTop }}
        />
      ) : null}
      {children}
    </Screen>
  )
}

/* -------------------------------------------------------------------------- */
/* Today                                                                      */
/* -------------------------------------------------------------------------- */

const WEEK = ["S", "M", "T", "W", "T", "F", "S"]
const TODAY = 3

/** The lavender estimate chips on the body ("Twin Age, est. 42"). */
function AgeChip({
  label,
  value,
  left,
  top,
  width,
}: {
  label: string
  value: string
  left: number
  top: number
  width: number
}) {
  return (
    <span
      className="absolute z-10 flex h-8 items-center justify-between rounded-full bg-lavender px-3 text-sm leading-5 whitespace-nowrap text-foreground"
      style={{ left, top, width }}
    >
      <span>{label}</span>
      <span className="tabular-nums">{value}</span>
    </span>
  )
}

/**
 * Today, as the first report is on its way: greeting, the week on the ring,
 * the body with its two estimates, a violet glass card over the body and the
 * dock. `chipsTop` is the top of the first chip; the card sits at `cardTop`.
 */
export function TodayPage({
  chipsTop,
  cardTop,
  children,
}: {
  chipsTop: number
  cardTop: number
  children: React.ReactNode
}) {
  return (
    <Screen>
      <VioletBackdrop />
      <BodyHero
        src={APP_ASSETS.body}
        notch={false}
        dial={WEEK.map((label, index) => (
          <DialDay
            key={index}
            step={index - TODAY}
            label={label}
            selected={index === TODAY}
            className={cn(
              "size-8 text-[10.5px] font-normal",
              index === TODAY ? "bg-lavender text-foreground" : "opacity-100"
            )}
          />
        ))}
      />
      <Greeting name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} />
      <AgeChip label="Muscle Age, est." value="34" left={230} top={chipsTop} width={158} />
      <AgeChip label="Twin Age, est." value="42" left={26} top={chipsTop + 60} width={146} />
      <GlassCard
        tint={0.45}
        optics={{ tintColor: "#6a3aa8" }}
        className="absolute left-1/2 z-20 flex w-[307px] -translate-x-1/2 flex-col items-center gap-3 rounded-[24px] bg-[rgb(106_58_168/0.45)]! p-[30px] text-white!"
        style={{ top: cardTop }}
      >
        {children}
      </GlassCard>
      <AppDock active="today" />
    </Screen>
  )
}

/** Card title and text over the body, white. */
export function TodayCardTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return <h2 className={cn("w-full text-lg leading-[1.25] font-medium", className)} {...props} />
}

export function TodayCardText({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("w-full text-sm leading-[1.25] opacity-92", className)} {...props} />
}

/* -------------------------------------------------------------------------- */
/* Keyboard                                                                   */
/* -------------------------------------------------------------------------- */

const ROWS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"]

function Key({
  className,
  children,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "flex h-[42px] items-center justify-center rounded-[8.5px] bg-white/90 text-[22px] leading-none text-black shadow-[0_1px_0_rgb(0_0_0/0.15)] dark:bg-white/25 dark:text-white",
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}

/** The iOS keyboard, upper case, with its suggestion bar. A picture: it takes no input. */
export function IosKeyboard({ suggestions = ["“Design”", "Designs", "Designed"] }: { suggestions?: string[] }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 z-30 flex h-[332px] flex-col rounded-t-[26px] bg-white/45 px-1.5 pt-2 backdrop-blur-xl dark:bg-black/35"
    >
      <div className="flex h-9 items-center justify-around text-[17px] text-foreground">
        {suggestions.map((word) => (
          <span key={word} className="flex-1 text-center">
            {word}
          </span>
        ))}
      </div>
      <div className="mt-2 flex flex-col gap-3">
        <div className="flex gap-1.5">
          {ROWS[0]!.split("").map((letter) => (
            <Key key={letter} className="flex-1">
              {letter}
            </Key>
          ))}
        </div>
        <div className="flex gap-1.5 px-5">
          {ROWS[1]!.split("").map((letter) => (
            <Key key={letter} className="flex-1">
              {letter}
            </Key>
          ))}
        </div>
        <div className="flex gap-1.5">
          <Key className="w-[46px] shrink-0">
            <ArrowLeftIcon className="size-5 rotate-90" strokeWidth={2.5} />
          </Key>
          <div className="flex flex-1 gap-1.5 px-2.5">
            {ROWS[2]!.split("").map((letter) => (
              <Key key={letter} className="flex-1">
                {letter}
              </Key>
            ))}
          </div>
          <Key className="w-[46px] shrink-0">
            <DeleteIcon className="size-5" />
          </Key>
        </div>
        <div className="flex gap-1.5">
          <Key className="w-[92px] shrink-0 text-base">123</Key>
          <Key className="flex-1" />
          <Key className="w-[92px] shrink-0">
            <CornerDownLeftIcon className="size-5" />
          </Key>
        </div>
      </div>
      <div className="mt-auto mb-6 flex items-center justify-between px-6 text-foreground">
        <SmileIcon className="size-7" />
        <MicIcon className="size-6" />
      </div>
    </div>
  )
}
