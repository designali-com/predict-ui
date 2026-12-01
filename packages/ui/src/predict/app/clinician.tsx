"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { Input } from "@ui-sdk/react/input"
import { Toggle, ToggleGroup } from "@ui-sdk/react/toggle"
import { cn } from "cn"

import { AppTabs, AppTabsList, AppTabsTrigger } from "./app-glass"
import { ChevronRightIcon } from "./icons"

// The clinician app ("Proposed doctor"): denser pages than the patient app, a
// 10px gutter, 30px titles, rows of patients sorted by how long they have
// waited, a review sheet and the patient's Overview / Plan / Data / Messages tabs.

/** The scrolling column of a clinician page: 48px from the top, 10px gutter, 16px between blocks. */
function ClinicianPage({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="clinician-page"
      className={cn(
        "relative z-10 flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-2.5 pt-12 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className
      )}
      {...props}
    />
  )
}

/** 30px medium page title ("Patients", "Rohan K."). */
function ClinicianTitle({ className, ...props }: React.ComponentProps<"h1">) {
  return (
    <h1
      data-slot="clinician-title"
      className={cn("text-[30px] leading-9 font-medium text-foreground", className)}
      {...props}
    />
  )
}

/** 15px grey line under the title. */
function ClinicianLead({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="clinician-lead"
      className={cn("text-[15px] leading-[21px] text-subtle", className)}
      {...props}
    />
  )
}

/** 44px pill in the header: "More" on tint, "Add patient" on lavender. */
function ClinicianPill({
  tone = "tint",
  className,
  ...props
}: ButtonPrimitive.Props & { tone?: "tint" | "lavender" }) {
  return (
    <ButtonPrimitive
      data-slot="clinician-pill"
      className={cn(
        "inline-flex h-11 shrink-0 items-center justify-center rounded-full text-[15px] leading-[1.25] font-medium text-brand outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary",
        tone === "tint" ? "bg-tint px-[18px] hover:bg-lavender" : "bg-lavender px-4 hover:bg-lavender/70",
        className
      )}
      {...props}
    />
  )
}

/** The lavender card rows sit in: 40px corners, 8px inset, inner violet glow. */
function ClinicianCard({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="clinician-card"
      role="list"
      className={cn(
        "relative flex w-full flex-col overflow-hidden rounded-[40px] border border-lavender bg-lavender p-2 text-foreground shadow-surface",
        className
      )}
      {...props}
    />
  )
}

/** Violet 14px heading inside a card ("Needs review, 3"). */
function ClinicianSection({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <h2
      data-slot="clinician-section"
      className={cn("px-3 py-2.5 text-sm font-medium text-brand dark:text-primary", className)}
      {...props}
    />
  )
}

/** The 1px rule between rows. */
function ClinicianDivider({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      data-slot="clinician-divider"
      className={cn("h-px w-full shrink-0 bg-black/15 dark:bg-white/15", className)}
      {...props}
    />
  )
}

/** How long a patient has waited: "23 / days" on a white tile. */
function WaitBadge({
  days,
  className,
  ...props
}: React.ComponentProps<"span"> & { days: number }) {
  return (
    <span
      data-slot="wait-badge"
      aria-label={`Waiting ${days} ${days === 1 ? "day" : "days"}`}
      className={cn(
        "flex h-12 w-[52px] shrink-0 flex-col items-center justify-center rounded-[16px] bg-background leading-[1.25]",
        className
      )}
      {...props}
    >
      <span aria-hidden="true" className="text-[19px] font-medium text-brand tabular-nums dark:text-primary">
        {days}
      </span>
      <span aria-hidden="true" className="text-xs text-foreground">
        {days === 1 ? "day" : "days"}
      </span>
    </span>
  )
}

type ClinicianRowProps = Omit<ButtonPrimitive.Props, "title"> & {
  /** A `WaitBadge`, an `IconTile`, a glyph. */
  leading?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  /** Grey text at the end ("102 mg/dL", "Edit note"). */
  meta?: React.ReactNode
  /** Anything else at the end, before the chevron. */
  trailing?: React.ReactNode
  /** Show the chevron. Defaults to true when the row does something. */
  chevron?: boolean
  /** Render as plain content instead of a button. */
  static?: boolean
}

/**
 * A row in a clinician card: medium 16px title, 14px grey description,
 * optional value and chevron ("Kabir M. · Message ›", "LDL · 102 mg/dL ›").
 */
function ClinicianRow({
  leading,
  title,
  description,
  meta,
  trailing,
  chevron,
  static: isStatic = false,
  className,
  ...props
}: ClinicianRowProps) {
  const showChevron = chevron ?? !isStatic
  const content = (
    <>
      {leading}
      <span className="flex min-w-0 flex-1 flex-col text-start">
        <span className="text-base font-medium text-foreground">{title}</span>
        {description ? <span className="text-sm text-subtle">{description}</span> : null}
      </span>
      {meta ? <span className="shrink-0 text-[15px] whitespace-nowrap text-subtle">{meta}</span> : null}
      {trailing}
      {showChevron ? <ChevronRightIcon className="shrink-0 text-faint" /> : null}
    </>
  )
  const rowClass = cn(
    "flex w-full items-center gap-3 px-2 py-3 outline-none",
    !isStatic &&
      "rounded-[24px] transition-colors hover:bg-white/40 focus-visible:ring-2 focus-visible:ring-brand/40 dark:hover:bg-white/5",
    className
  )
  if (isStatic) {
    return (
      <div data-slot="clinician-row" role="listitem" className={rowClass}>
        {content}
      </div>
    )
  }
  return (
    <div role="listitem" className="contents">
      <ButtonPrimitive data-slot="clinician-row" className={rowClass} {...props}>
        {content}
      </ButtonPrimitive>
    </div>
  )
}

/** A wearable reading with its little picture: "Resting heart rate · 58 bpm". */
function MetricRow({
  glyph,
  title,
  description,
  value,
  unit,
  className,
  ...props
}: Omit<ButtonPrimitive.Props, "title"> & {
  glyph: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  value: React.ReactNode
  unit?: React.ReactNode
}) {
  return (
    <div role="listitem" className="contents">
      <ButtonPrimitive
        data-slot="metric-row"
        className={cn(
          "flex h-[60px] w-full items-center gap-3 rounded-[24px] py-[9px] pr-2 pl-3 outline-none transition-colors hover:bg-white/40 focus-visible:ring-2 focus-visible:ring-brand/40 dark:hover:bg-white/5",
          className
        )}
        {...props}
      >
        <span aria-hidden="true" className="relative h-9 w-14 shrink-0 text-brand dark:text-primary">
          {glyph}
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-px text-start leading-[1.25]">
          <span className="text-base text-foreground">{title}</span>
          {description ? <span className="text-[13px] text-subtle">{description}</span> : null}
        </span>
        <span className="flex shrink-0 items-baseline gap-1 leading-[1.25] whitespace-nowrap">
          <span className="text-lg font-medium text-foreground tabular-nums">{value}</span>
          {unit ? <span className="text-[13px] text-subtle">{unit}</span> : null}
        </span>
        <ChevronRightIcon className="shrink-0 text-faint" />
      </ButtonPrimitive>
    </div>
  )
}

/** A small lavender pill with a note ("Was 18"). */
function StatusChip({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="status-chip"
      className={cn(
        "inline-flex h-7 shrink-0 items-center justify-center rounded-full bg-lavender px-3 text-xs leading-5 text-foreground shadow-button-soft",
        className
      )}
      {...props}
    />
  )
}

/** A card of plain words: "Rohan will read", "What Rohan reads". */
function NoteCard({
  title,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & { title: React.ReactNode }) {
  return (
    <section
      data-slot="note-card"
      className={cn(
        "relative flex w-full flex-col gap-1 overflow-hidden rounded-[40px] border border-lavender bg-lavender p-[18px] text-foreground shadow-surface",
        className
      )}
      {...props}
    >
      <h3 className="text-[17px] font-medium">{title}</h3>
      <p className="text-sm leading-5">{children}</p>
    </section>
  )
}

/** The patient's sections, on Base UI tabs with the travelling glass lens. */
function ClinicianTabs(props: React.ComponentProps<typeof AppTabs>) {
  return <AppTabs {...props} className={cn("gap-4", props.className)} />
}

function ClinicianTabsList({ className, ...props }: React.ComponentProps<typeof AppTabsList>) {
  return (
    <AppTabsList
      className={cn(
        "h-auto w-full gap-0.5 rounded-full border-0 bg-lavender p-1",
        "[&_[data-glass-highlight]]:bg-background [&_[data-glass-highlight]_span]:bg-background",
        className
      )}
      {...props}
    />
  )
}

function ClinicianTabsTrigger({ className, ...props }: React.ComponentProps<typeof AppTabsTrigger>) {
  return (
    <AppTabsTrigger
      tone="secondary"
      className={cn(
        "h-11 flex-1 px-0 py-0 text-[15px] leading-[1.25] text-foreground! data-active:font-medium data-active:text-brand! dark:data-active:text-primary!",
        className
      )}
      {...props}
    />
  )
}

/** The tinted 16px-corner input of the clinician forms ("Work email"). */
function ClinicianInput({ className, ...props }: React.ComponentProps<typeof Input>) {
  return (
    <Input
      className={cn(
        "h-[52px] w-full rounded-[16px] border border-black/15 bg-tint px-4 text-base text-foreground outline-none transition-colors placeholder:text-subtle focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/20 dark:border-white/15",
        className
      )}
      {...props}
    />
  )
}

/** A row of choice pills, on ui-sdk's toggle group. Single choice unless `multiple`. */
function ChoiceGroup({
  label,
  className,
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroup> & { label: string }) {
  const id = React.useId()
  return (
    <div data-slot="choice-group" className={cn("flex w-full flex-col gap-1.5", className)}>
      <p id={id} className="text-sm leading-[1.25] font-medium text-foreground">
        {label}
      </p>
      <ToggleGroup
        aria-labelledby={id}
        deselectable={props.multiple ? undefined : false}
        className="flex flex-wrap gap-1.5"
        {...props}
      >
        {children}
      </ToggleGroup>
    </div>
  )
}

/** A pill in a `ChoiceGroup`: outlined violet on lavender when chosen, white otherwise. */
function ChoiceChip({ className, ...props }: React.ComponentProps<typeof Toggle>) {
  return (
    <Toggle
      className={cn(
        "rounded-full border-[1.5px] border-lavender bg-background px-3.5 py-3 text-sm leading-[1.25] whitespace-nowrap text-foreground outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/40",
        "data-pressed:border-brand data-pressed:bg-lavender data-pressed:font-medium data-pressed:text-brand dark:data-pressed:border-primary dark:data-pressed:text-primary",
        className
      )}
      {...props}
    />
  )
}

export {
  ChoiceChip,
  ChoiceGroup,
  ClinicianCard,
  ClinicianDivider,
  ClinicianInput,
  ClinicianLead,
  ClinicianPage,
  ClinicianPill,
  ClinicianRow,
  ClinicianSection,
  ClinicianTabs,
  ClinicianTabsList,
  ClinicianTabsTrigger,
  ClinicianTitle,
  MetricRow,
  NoteCard,
  StatusChip,
  WaitBadge,
  type ClinicianRowProps,
}
