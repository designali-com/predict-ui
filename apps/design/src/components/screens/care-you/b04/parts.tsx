"use client"

import * as React from "react"
import { Switch, SwitchThumb } from "@ui-sdk/react/switch"
import { Gauge, Watch } from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"
import { AppDock } from "@workspace/ui/predict/app/app-dock"
import { TextLink, VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { CardGroupLabel, CardHeading, FloatingSheetHeader, ProfileTopBar } from "@workspace/ui/predict/app/care"
import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import { GlassSurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"

// Shared parts of the "Proposed Care and You" settings pages in this batch:
// the You page chrome (back button, Rohan's photo, the dock on its violet
// band), the 346px glass card each setting sits on, its plain "words" items,
// the switch rows, and the frosted sheet that rises over Devices.

/* -------------------------------------------------------------------------- */
/* Page chrome                                                                 */
/* -------------------------------------------------------------------------- */

/**
 * A You page: the content scrolls under the top bar from y = `top`, and ends
 * above the dock so the last action can scroll clear of it.
 */
function YouPage({
  children,
  overlay,
  dock = true,
  top = 139,
}: {
  children: React.ReactNode
  /** Drawn over the page, outside the scroll (a sheet). */
  overlay?: React.ReactNode
  dock?: boolean
  /** Where the first card starts, in px. */
  top?: number
}) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" />
      <div
        className="absolute inset-0 z-10 flex flex-col items-center gap-[18px] overflow-y-auto pb-[120px] [scrollbar-width:none]"
        style={{ paddingTop: top }}
      >
        {children}
      </div>
      <ProfileTopBar name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} className="[&_[data-slot=back-button]]:size-11" />
      {dock ? <AppDock active="today" /> : null}
      {overlay}
    </Screen>
  )
}

/** The 346px glass card a setting sits on: 32px corners, 24px in. */
function YouCard({
  title,
  description,
  className,
  children,
}: {
  title?: React.ReactNode
  description?: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  return (
    <GlassSurfaceCard className={cn("w-[346px] shrink-0 gap-3 rounded-[32px] p-6", className)}>
      {title ? <CardHeading title={title} description={description} className="ps-0" /> : null}
      {children}
    </GlassSurfaceCard>
  )
}

/** The violet 14px label over a run of switches ("Reminders", "Alerts"). */
function YouGroupLabel({ className, ...props }: React.ComponentProps<typeof CardGroupLabel>) {
  return <CardGroupLabel className={cn("ps-1 pt-3 text-sm", className)} {...props} />
}

/* -------------------------------------------------------------------------- */
/* Rows                                                                        */
/* -------------------------------------------------------------------------- */

/** A plain item: a 15px name and grey 13px lines under it ("Resend / Your name, email…"). */
function WordsItem({ title, lines }: { title: React.ReactNode; lines: React.ReactNode[] }) {
  return (
    <div role="listitem" className="flex w-full flex-col gap-0.5 leading-[1.25]">
      <p className="text-[15px] font-medium text-foreground">{title}</p>
      <div className="text-[13px] text-subtle">
        {lines.map((line, index) => (
          <p key={index}>{line}</p>
        ))}
      </div>
    </div>
  )
}

/** A column of words items, from `[title, ...lines]` tuples. */
function WordsList({ label, items }: { label: string; items: [string, ...string[]][] }) {
  return (
    <div role="list" aria-label={label} className="flex w-full flex-col gap-3">
      {items.map(([title, ...lines]) => (
        <WordsItem key={title} title={title} lines={lines} />
      ))}
    </div>
  )
}

/** A setting with a switch: the name, an optional grey line, and the PREDICT switch at the end. */
function ToggleRow({
  title,
  description,
  defaultChecked,
  disabled,
  className,
}: {
  title: React.ReactNode
  description?: React.ReactNode
  defaultChecked?: boolean
  disabled?: boolean
  className?: string
}) {
  return (
    <label
      className={cn(
        "flex w-full cursor-pointer items-center gap-3 px-3 py-[7px] has-[[data-disabled]]:cursor-default",
        className
      )}
    >
      <span className="flex min-w-0 flex-1 flex-col text-foreground">
        <span className="text-base">{title}</span>
        {description ? <span className="text-[13px] text-subtle">{description}</span> : null}
      </span>
      <Switch
        defaultChecked={defaultChecked}
        disabled={disabled}
        className="relative inline-flex h-[26px] w-[48.5px] shrink-0 items-center rounded-full border border-transparent bg-[#808085] shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/40 data-checked:bg-brand dark:bg-white/25 dark:data-checked:bg-primary"
      >
        <SwitchThumb className="block size-6 rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.2)] transition-[translate] duration-200 data-checked:translate-x-[22.5px] rtl:data-checked:-translate-x-[22.5px]" />
      </Switch>
    </label>
  )
}

/* -------------------------------------------------------------------------- */
/* Actions                                                                     */
/* -------------------------------------------------------------------------- */

/** The lavender second action with violet text ("I do not recognise this"). */
function SoftAction({ className, ...props }: React.ComponentProps<typeof PredictButton>) {
  return <PredictButton variant="accent" size="lg" className={cn("text-base leading-5", className)} {...props} />
}

/** A violet 15px text action without underline ("What each one means", "Disconnect"). */
function VioletLink({ className, ...props }: React.ComponentProps<typeof TextLink>) {
  return <TextLink className={cn("text-[15px] leading-[1.25] font-medium no-underline", className)} {...props} />
}

/* -------------------------------------------------------------------------- */
/* Devices                                                                     */
/* -------------------------------------------------------------------------- */

const DEVICES = [
  { name: "Apple Watch", status: "Synced today", Icon: Watch },
  { name: "Garmin Forerunner", status: "Synced today", Icon: Watch },
  { name: "Home scale", status: "Nothing since Monday", Icon: Gauge },
]

/** The Devices card: each connected device with its last sync, and "Add a device". */
function DevicesCard() {
  return (
    <YouCard title="Devices" description="Connected" className="gap-[19px]">
      <ListGroup aria-label="Connected devices" className="gap-[19px]">
        {DEVICES.map(({ name, status, Icon }) => (
          <ListRow
            key={name}
            title={name}
            description={status}
            leading={
              <IconTile>
                <Icon aria-hidden />
              </IconTile>
            }
          />
        ))}
      </ListGroup>
      <PredictButton className="w-[290px]">Add a device</PredictButton>
    </YouCard>
  )
}

/* -------------------------------------------------------------------------- */
/* Sheet                                                                       */
/* -------------------------------------------------------------------------- */

/** The frosted sheet that rises over a page and runs off the bottom edge, with the violet handle. */
function RisingSheet({
  top,
  title,
  children,
}: {
  /** Where the sheet's top edge sits, in px. */
  top: number
  title: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <GlassSurfaceCard
      role="dialog"
      aria-modal="true"
      aria-label={typeof title === "string" ? title : undefined}
      className="absolute inset-x-0 bottom-[-40px] z-50 items-center gap-3 rounded-[40px] px-[30px] pt-5 pb-[60px] text-foreground"
      style={{ top }}
    >
      <span aria-hidden className="h-[7px] w-[149px] shrink-0 rounded-full bg-brand/50 dark:bg-primary/50" />
      <FloatingSheetHeader title={title} />
      {children}
    </GlassSurfaceCard>
  )
}

export { DevicesCard, RisingSheet, SoftAction, ToggleRow, VioletLink, WordsItem, WordsList, YouCard, YouGroupLabel, YouPage }

/* -------------------------------------------------------------------------- */
/* Reminders                                                                   */
/* -------------------------------------------------------------------------- */

const REMINDERS: { title: string; time: string; on: boolean }[] = [
  { title: "Daily brief", time: "8:00 am", on: true },
  { title: "Log a meal", time: "1:00 pm", on: false },
  { title: "Evening reminder", time: "9:30 pm", on: true },
  { title: "Week in review", time: "Sun, 9:00 am", on: false },
]

/** The "Reminders" label and its four timed switches. `blocked` greys them out (the phone blocks them). */
function ReminderToggles({ blocked = false }: { blocked?: boolean }) {
  return (
    <div role="group" aria-label="Reminders" className={cn("flex w-full flex-col gap-3", blocked && "opacity-45")}>
      <YouGroupLabel>Reminders</YouGroupLabel>
      {REMINDERS.map(({ title, time, on }) => (
        <ToggleRow key={title} title={title} description={time} defaultChecked={on} disabled={blocked} />
      ))}
    </div>
  )
}

export { ReminderToggles }
