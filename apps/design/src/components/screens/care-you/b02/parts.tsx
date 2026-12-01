"use client"

import * as React from "react"
import { Switch, SwitchThumb } from "@ui-sdk/react/switch"
import { CalendarDaysIcon, ChevronDownIcon } from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"
import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { AppDock } from "@workspace/ui/predict/app/app-dock"
import { VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import {
  CardHeading,
  DetailCard,
  DetailCardText,
  FloatingSheetHeader,
  ProfileTopBar,
} from "@workspace/ui/predict/app/care"
import { ConfirmationHero, ConfirmationText, DangerLink } from "@workspace/ui/predict/app/confirmation"
import { ShareSwitch } from "@workspace/ui/predict/app/family"
import { ButtonStack, PredictButton } from "@workspace/ui/predict/app/predict-button"
import { GlassSurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"

// Shared parts of the "Proposed Care and You" payment, clinic sharing, blood
// test and bookings screens: the page (back button, Rohan's photo, the dock on
// its violet band), the 346px glass card, the centred confirmation block, the
// data-kind switches, picker fields, booking cards, the glass sheet rising from
// the bottom edge and the violet toast.

/* -------------------------------------------------------------------------- */
/* Page                                                                        */
/* -------------------------------------------------------------------------- */

/** Back button, Rohan's photo, the dock and its violet band. */
function CarePage({ children }: { children: React.ReactNode }) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" />
      <ProfileTopBar name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} />
      {children}
      <AppDock active="today" />
    </Screen>
  )
}

/** The 346px glass card the page's content sits on (y = 153 by default). */
function CareCard({
  top = 153,
  title,
  description,
  className,
  children,
}: {
  top?: number
  title?: string
  description?: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  return (
    <GlassSurfaceCard
      role="region"
      aria-label={title}
      className={cn(
        "absolute left-1/2 z-10 w-[346px] -translate-x-1/2 items-start gap-[19px] rounded-[32px] p-6",
        className
      )}
      style={{ top }}
    >
      {title ? <CardHeading title={title} description={description} className="ps-0" /> : null}
      {children}
    </GlassSurfaceCard>
  )
}

/* -------------------------------------------------------------------------- */
/* Confirmation                                                                */
/* -------------------------------------------------------------------------- */

/** The lavender disc, a 28px title, grey text and the actions under it, centred. */
function CareConfirmation({
  top,
  icon,
  title,
  text,
  primary,
  secondary,
}: {
  /** Top of the disc in px. */
  top: number
  icon: React.ReactNode
  title: React.ReactNode
  text: React.ReactNode
  primary: React.ReactNode
  secondary?: React.ReactNode
}) {
  return (
    <div className="absolute inset-x-0 z-10 flex flex-col items-center gap-3.5 px-2.5" style={{ top }}>
      <ConfirmationHero icon={icon} title={title}>
        <ConfirmationText className="w-[310px]">{text}</ConfirmationText>
      </ConfirmationHero>
      <ButtonStack className="gap-3.5">
        <PredictButton>{primary}</PredictButton>
        {secondary ? <PredictButton variant="accent">{secondary}</PredictButton> : null}
      </ButtonStack>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* What a clinic can see                                                       */
/* -------------------------------------------------------------------------- */

const switchClass =
  "relative inline-flex h-[26px] w-[48.5px] shrink-0 items-center rounded-full border border-transparent bg-[#80788f] shadow-button outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/40 data-checked:bg-brand dark:bg-white/25 dark:data-checked:bg-primary"
const thumbClass =
  "block size-6 rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.2)] transition-[translate] duration-200 data-checked:translate-x-[22.5px] rtl:data-checked:-translate-x-[22.5px]"

type DataKind = { label: string; description?: string; on: boolean }

/** One switch per kind of data ("Blood reports", "Messages · Who can read…"). */
function DataKindSwitches({ kinds }: { kinds: DataKind[] }) {
  const [state, setState] = React.useState(() => kinds.map((kind) => kind.on))
  const set = (index: number, checked: boolean) =>
    setState((prev) => prev.map((value, i) => (i === index ? checked : value)))

  return (
    <div role="group" aria-label="What this clinic can see" className="-my-[7px] flex w-full flex-col gap-3">
      {kinds.map((kind, i) =>
        kind.description ? (
          <label key={kind.label} className="flex min-h-[38px] w-full cursor-pointer items-center gap-3 px-3 py-[7px]">
            <span className="flex min-w-0 flex-1 flex-col text-foreground">
              <span className="text-base">{kind.label}</span>
              <span className="text-[13px] text-subtle">{kind.description}</span>
            </span>
            <Switch className={switchClass} checked={state[i]} onCheckedChange={(checked) => set(i, checked)}>
              <SwitchThumb className={thumbClass} />
            </Switch>
          </label>
        ) : (
          <ShareSwitch
            key={kind.label}
            label={kind.label}
            className="h-[38px] px-3"
            checked={state[i]}
            onCheckedChange={(checked) => set(i, checked)}
          />
        )
      )}
    </div>
  )
}

/** 13px grey note inside a card. */
function CardNote({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-[13px] leading-[1.25] text-subtle", className)} {...props} />
}

/* -------------------------------------------------------------------------- */
/* Fields                                                                      */
/* -------------------------------------------------------------------------- */

/** The outlined 48px pill that opens a picker: a value and a calendar or chevron at the end. */
function PickerField({
  label,
  value,
  icon = "chevron",
  className,
}: {
  label: string
  value: React.ReactNode
  icon?: "calendar" | "chevron"
  className?: string
}) {
  return (
    <button
      type="button"
      aria-label={`${label}: ${typeof value === "string" ? value : ""}`.trim()}
      aria-haspopup={icon === "chevron" ? "listbox" : "dialog"}
      className={cn(
        "flex h-12 w-full shrink-0 items-center justify-between rounded-full border border-black/20 px-6 text-sm leading-5 text-foreground outline-none transition-colors hover:bg-lavender/30 focus-visible:ring-2 focus-visible:ring-brand/40 dark:border-white/20",
        className
      )}
    >
      <span>{value}</span>
      {icon === "calendar" ? (
        <CalendarDaysIcon aria-hidden="true" className="size-[18px] text-brand dark:text-primary" />
      ) : (
        <ChevronDownIcon aria-hidden="true" className="size-5 text-subtle" />
      )}
    </button>
  )
}

/** 13px grey label over a field ("House or flat, and building"). */
function FieldCaption({ className, ...props }: React.ComponentProps<"label">) {
  return <label className={cn("text-[13px] leading-[1.25] text-subtle", className)} {...props} />
}

/* -------------------------------------------------------------------------- */
/* Bookings                                                                    */
/* -------------------------------------------------------------------------- */

const pillAction =
  "flex h-11 min-h-11 shrink-0 items-center justify-center rounded-[22px] bg-background px-4 text-[15px] leading-[1.25] font-medium text-brand outline-none transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary"

type Booking = { title: string; text: string; prepare?: boolean; cancel?: boolean }

/** A lavender booking card: what, when, and Move / Prepare / Cancel. */
function BookingCard({ title, text, prepare = true, cancel = true }: Booking) {
  return (
    <DetailCard title={title} className="gap-2 p-[18px]" role="listitem">
      <DetailCardText>{text}</DetailCardText>
      <div className="flex w-full items-start gap-2">
        <button type="button" className={pillAction}>
          Move
        </button>
        {prepare ? (
          <button type="button" className={pillAction}>
            Prepare
          </button>
        ) : null}
        <span className="flex-1" />
        {cancel ? (
          <DangerLink className="px-3 text-[15px]">Cancel</DangerLink>
        ) : null}
      </div>
    </DetailCard>
  )
}

const BLOOD_PANEL: Booking = {
  title: "Blood panel, home collection",
  text: "Thu, 26 Nov, 7:00 to 9:00 am. Waiting for your clinic to confirm.",
}
const VIDEO_VISIT: Booking = {
  title: "Dr. Mehta, video visit",
  text: "Thu, 3 Dec at 10:30 am. Booked.",
}

/** "My bookings / Coming up": the two cards, the note, and Book a visit. */
function BookingsCard({ cancelled = false }: { cancelled?: boolean }) {
  return (
    <CareCard top={156} title="My bookings" description="Coming up">
      <div role="list" className="flex w-full flex-col gap-[19px]">
        <BookingCard {...BLOOD_PANEL} />
        <BookingCard {...VIDEO_VISIT} prepare={!cancelled} cancel={!cancelled} />
      </div>
      <CardNote>Past visits appear here after they happen.</CardNote>
      {cancelled ? null : <PredictButton className="w-[290px]">Book a visit</PredictButton>}
    </CareCard>
  )
}

/* -------------------------------------------------------------------------- */
/* Sheet and toast                                                             */
/* -------------------------------------------------------------------------- */

/** The glass sheet that rises over the page and runs off the bottom edge. */
function RisingSheet({
  top,
  title,
  children,
}: {
  /** Top edge in px. */
  top: number
  title: string
  children: React.ReactNode
}) {
  return (
    <GlassSurfaceCard
      role="dialog"
      aria-label={title}
      className="absolute inset-x-0 z-50 h-[520px] items-center gap-[15px] rounded-[40px] px-[30px] py-5"
      style={{ top }}
    >
      <span aria-hidden="true" className="h-[7px] w-[149px] shrink-0 rounded-full bg-brand/50 dark:bg-primary/50" />
      <FloatingSheetHeader title={title} />
      {children}
    </GlassSurfaceCard>
  )
}

/** Violet glass note with one action ("Visit cancelled. · Move it"). */
function ActionToast({
  title,
  action,
  className,
}: {
  title: React.ReactNode
  action: React.ReactNode
  className?: string
}) {
  return (
    <GlassCard
      role="status"
      aria-live="polite"
      material="tinted"
      className={cn(
        "absolute z-40 flex h-[74px] w-[354px] items-center justify-between rounded-[26px] border-[1.25px] border-white/85 bg-[rgb(51_0_102/0.6)] py-2.5 pr-3 pl-[18px] text-white shadow-[0_14px_36px_rgb(20_0_56/0.38),inset_0_0_30px_rgb(66_0_128/0.2)] backdrop-blur-xl",
        className
      )}
    >
      <p className="text-[15px] leading-[1.25] font-medium">{title}</p>
      <button
        type="button"
        className="flex h-11 items-center justify-center rounded-full px-1 text-[15px] leading-[1.25] font-medium text-white outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-white/60"
      >
        {action}
      </button>
    </GlassCard>
  )
}

export {
  ActionToast,
  BookingsCard,
  CardNote,
  CareCard,
  CareConfirmation,
  CarePage,
  DataKindSwitches,
  FieldCaption,
  PickerField,
  RisingSheet,
  type DataKind,
}
