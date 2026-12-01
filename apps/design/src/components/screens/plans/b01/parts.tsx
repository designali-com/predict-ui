"use client"

import * as React from "react"
import { CalendarDays, Camera, Mic, Utensils } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"

import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { GlassLayer } from "@workspace/ui/components/liquid-glass/glass-layer"
import { GlassSelect, type GlassSelectOption } from "@workspace/ui/components/liquid-glass/glass-select"
import { AppGlassBar, AppGlassCircle } from "@workspace/ui/predict/app/app-glass"
import { BackButton, PageLead, PageTitle, VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { GridIcon, PredictMark, TodayIcon, TwinIcon } from "@workspace/ui/predict/app/icons"
import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile, PersonAvatar } from "@workspace/ui/predict/app/person-avatar"
import {
  MealCard,
  PlanCalendarIcon,
  PlanCutleryIcon,
  PlanHeader,
  PlanHeaderAction,
  PlanMoreButton,
  PlanPersonIcon,
  PlanPillIcon,
  PlanPulseIcon,
  PlanShieldIcon,
  PlanSparkIcon,
  PlanTile,
  PlanTileEyebrow,
  PlanTileText,
  PlanTileTitle,
} from "@workspace/ui/predict/app/plans"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"

// Shared parts of the "Proposed Plans" frames (batch b01): the page with the
// back button, Rohan's avatar and the dock, the glass card the plans sit in,
// the plan list, Nutrition today, the food sheet and the saved toast.

/* -------------------------------------------------------------------------- */
/* Dock                                                                        */
/* -------------------------------------------------------------------------- */

/**
 * The dock of the Plans frames: the everything menu is open (a violet disc in
 * the glass circle), Today sits in a lavender pill, Ask PREDICT at the end.
 */
export function PlansDock() {
  return (
    <nav
      aria-label="Main"
      className="absolute bottom-5 left-1/2 z-40 flex h-[60px] w-[311px] -translate-x-1/2 items-center justify-between"
    >
      <AppGlassCircle aria-label="Everything" aria-current="page" className="bg-white/90 dark:bg-white/10">
        <span
          data-glass-host=""
          className="relative flex size-12 items-center justify-center rounded-full bg-brand text-white shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]"
        >
          <GlassLayer material="tinted" />
          <GridIcon className="relative text-white" />
        </span>
      </AppGlassCircle>

      <AppGlassBar className="flex h-[60px] w-[181px] items-center justify-center gap-[5px] bg-white/90 pr-3.5 pl-3 dark:bg-white/10">
        <button
          type="button"
          aria-label="Today"
          className="flex h-12 items-center justify-center gap-1 rounded-full bg-lavender px-[18px] text-base leading-6 text-foreground shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)] outline-none focus-visible:ring-2 focus-visible:ring-brand/40 dark:bg-white/12"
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

/* -------------------------------------------------------------------------- */
/* Page                                                                        */
/* -------------------------------------------------------------------------- */

/**
 * A Plans page: the violet band at the bottom, the back button and Rohan's
 * avatar at the top, the dock. `children` sit on top (the card at y = 147,
 * sheets and toasts).
 */
export function PlansScene({ children, dock = true }: { children: React.ReactNode; dock?: boolean }) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" fadeHeight={100} />
      <BackButton className="absolute top-[59px] left-[37px] z-20 size-11" />
      <PersonAvatar
        name="Rohan"
        src={APP_ASSETS.avatarRohan}
        size="lg"
        className="absolute top-[51px] right-[47px] z-20"
      />
      {children}
      {dock ? <PlansDock /> : null}
    </Screen>
  )
}

/** The glass card the plans sit in: 346 wide at y = 147, 32px corners. */
export function PlansCard({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof GlassCard>, "children"> & { children: React.ReactNode }) {
  return (
    <GlassCard
      tint={0.55}
      className={cn(
        "absolute top-[147px] left-1/2 flex w-[346px] -translate-x-1/2 flex-col gap-[19px] rounded-[32px] bg-lavender/20 p-6 shadow-surface",
        className
      )}
      {...props}
    >
      {children}
    </GlassCard>
  )
}

/* -------------------------------------------------------------------------- */
/* Plans home                                                                  */
/* -------------------------------------------------------------------------- */

export function PlansHeader() {
  return (
    <PlanHeader
      title="Plans"
      description="4 plans, 2 due today"
      action={<PlanHeaderAction>Add a plan</PlanHeaderAction>}
    />
  )
}

/** "Due now / Lunch" with the one-tap log of the usual lunch. */
export function DueNowTile() {
  return (
    <PlanTile padding="lg">
      <PlanTileEyebrow>Due now</PlanTileEyebrow>
      <PlanTileTitle>Lunch</PlanTileTitle>
      <PlanTileText>Your usual: dal, rice, curd. About 24 g protein.</PlanTileText>
      <PredictButton block>Log my usual lunch</PredictButton>
    </PlanTile>
  )
}

/** "Today / All done for today" once everything due is logged. */
export function AllDoneTile() {
  return (
    <PlanTile padding="lg">
      <PlanTileEyebrow>Today</PlanTileEyebrow>
      <PlanTileTitle>All done for today</PlanTileTitle>
      <PlanTileText>Next: breakfast, tomorrow.</PlanTileText>
    </PlanTile>
  )
}

const PLAN_ROWS = [
  { Icon: PlanPersonIcon, title: "Ask Dr. Mehta about LDL", description: "Thu 3 Dec. From your 12 Nov report" },
  { Icon: PlanCalendarIcon, title: "Retest Vitamin D", description: "Reminder, your 12 Nov report", meta: "March" },
  { Icon: PlanCutleryIcon, title: "Nutrition", description: "Predict’s draft, from your profile", meta: "Day 4" },
  { Icon: PlanPulseIcon, title: "Exercise programme", description: "From your clinic", meta: "2 of 3 done" },
  { Icon: PlanPillIcon, title: "GLP-1 support", description: "You started it. Check-in Sunday", meta: "Week 2" },
  { Icon: PlanPillIcon, title: "Vitamin D", description: "Prescribed by Dr. Mehta", meta: "Sun 29 Nov" },
] as const

/** Every plan, with what is next on each. */
export function PlanList() {
  return (
    <ListGroup className="gap-2.5">
      {PLAN_ROWS.map(({ Icon, title, description, ...rest }) => (
        <ListRow
          key={title}
          className="py-1"
          leading={
            <IconTile>
              <Icon />
            </IconTile>
          }
          title={title}
          description={description}
          meta={"meta" in rest ? rest.meta : undefined}
        />
      ))}
      <ListRow
        static
        className="py-1"
        leading={
          <IconTile>
            <PlanSparkIcon />
          </IconTile>
        }
        title="Magnesium trial"
        description="You started it. Day 12 of 28"
        trailing={
          <PredictButton variant="accent" size="md" className="text-sm font-medium">
            Mark taken
          </PredictButton>
        }
      />
      <ListRow
        className="py-1"
        leading={
          <IconTile>
            <PlanShieldIcon />
          </IconTile>
        }
        title="Modes"
        description="You set it"
        meta="Steady"
      />
    </ListGroup>
  )
}

/** A grey loading bar, standing in for text while Plans opens. */
export function LoadingBar({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("block animate-pulse rounded-full", className)} />
}

/* -------------------------------------------------------------------------- */
/* Nutrition today                                                             */
/* -------------------------------------------------------------------------- */

const MEALS = [
  { meal: "Breakfast", detail: "Paneer bhurji, about 28 g protein" },
  { meal: "Lunch", detail: "Due now. Your usual, about 24 g protein" },
  { meal: "Snack", detail: "Roasted chana, 4:00 pm" },
  { meal: "Dinner", detail: "8:30 pm, not logged yet" },
] as const

/** The day's meals, a note on the goal, then Log a meal and a quiet link. */
export function NutritionToday({
  description = "About 28 g protein so far, of 110 g",
  noteTitle = "110 g is a guide",
  note = "From your goal and profile. Predict’s draft, until a clinician approves a plan.",
  link = "Hide numbers",
}: {
  description?: string
  noteTitle?: string
  note?: string
  link?: string
}) {
  return (
    <PlansCard className="items-center">
      <PlanHeader title="Nutrition today" description={description} action={<PlanMoreButton />} />
      <div className="flex w-full flex-col gap-2">
        {MEALS.map((item) => (
          <MealCard key={item.meal} meal={item.meal} detail={item.detail} />
        ))}
        <PlanTile padding="xl">
          <PlanTileTitle tone="brand">{noteTitle}</PlanTileTitle>
          <PlanTileText tone="default">{note}</PlanTileText>
        </PlanTile>
      </div>
      <PredictButton block>Log a meal</PredictButton>
      <button
        type="button"
        className="flex h-11 w-[200px] items-center justify-center rounded-full text-sm leading-[1.25] font-medium text-brand outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary"
      >
        {link}
      </button>
    </PlansCard>
  )
}

/* -------------------------------------------------------------------------- */
/* Food sheet                                                                  */
/* -------------------------------------------------------------------------- */

/**
 * The glass sheet that rises over the plan for food: what you had, by typing,
 * voice or photo, your usual at this hour, then Save.
 */
export function FoodSheet({ usual = ["Dal, rice, curd", "Tea with milk"] }: { usual?: string[] }) {
  const [meal, setMeal] = React.useState("")
  const inputId = React.useId()
  return (
    <PlansSheet
      label="Log food"
      height={498}
      title={
        <span className="flex items-center gap-2 text-brand dark:text-primary">
          <Utensils className="size-5" aria-hidden="true" />
          <span className="text-foreground">Food</span>
        </span>
      }
    >
      <div className="flex h-[50px] w-full items-center gap-2.5 rounded-full border border-white/22 bg-lavender pr-[18px] pl-3.5 text-brand dark:bg-white/10 dark:text-primary">
        <label htmlFor={inputId} className="sr-only">
          What did you have?
        </label>
        <input
          id={inputId}
          value={meal}
          onChange={(event) => setMeal(event.target.value)}
          placeholder="What did you have?"
          className="min-w-0 flex-1 bg-transparent text-[15px] leading-[1.25] text-foreground outline-none placeholder:text-foreground"
        />
        <button type="button" aria-label="Say it" className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
          <Mic className="size-5" />
        </button>
        <button type="button" aria-label="Take a photo" className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
          <Camera className="size-5" />
        </button>
      </div>

      <p className="text-[13px] leading-[1.25] font-medium text-foreground">Your usual at this hour</p>
      <div className="flex gap-2">
        {usual.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={meal === item}
            onClick={() => setMeal(item)}
            className="rounded-full bg-lavender px-3.5 py-[9px] text-sm leading-[1.25] text-foreground outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/40 aria-pressed:bg-brand aria-pressed:text-white dark:bg-white/10"
          >
            {item}
          </button>
        ))}
      </div>

      <PredictButton block>Save</PredictButton>
    </PlansSheet>
  )
}

/**
 * The glass sheet that rises from the bottom over a plan: grab handle, title
 * and Close, then its content. 401 wide, 40px corners.
 */
export function PlansSheet({
  label,
  title,
  height,
  className,
  children,
}: {
  label: string
  title: React.ReactNode
  height: number
  className?: string
  children: React.ReactNode
}) {
  return (
    <GlassCard
      role="dialog"
      aria-label={label}
      tint={0.45}
      className={cn(
        "absolute bottom-0 left-1/2 z-40 flex w-[401px] -translate-x-1/2 flex-col items-center gap-[15px] rounded-[40px] bg-lavender/20 px-[30px] py-5 shadow-surface",
        className
      )}
      style={{ height }}
    >
      <span aria-hidden="true" className="h-[7px] w-[149px] shrink-0 rounded-full bg-brand/50 dark:bg-primary/50" />
      <header className="flex w-full items-center justify-between">
        <h2 className="text-lg leading-[1.25] font-medium text-foreground">{title}</h2>
        <button
          type="button"
          className="flex h-11 w-12 items-center justify-center rounded-full text-[15px] leading-[1.25] text-brand outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary"
        >
          Close
        </button>
      </header>
      {children}
    </GlassCard>
  )
}

/* -------------------------------------------------------------------------- */
/* Saved toast                                                                 */
/* -------------------------------------------------------------------------- */

/** Deep violet glass toast after a one-tap log: "Lunch saved" with Undo and Edit. */
export function SavedToast({
  title = "Lunch saved",
  description = "About 24 g, 52 of 110 g today",
}: {
  title?: string
  description?: string
}) {
  return (
    <div
      role="status"
      data-glass-host=""
      className="absolute top-[682px] left-6 z-40 flex h-[74px] w-[354px] items-center justify-between overflow-hidden rounded-[26px] border-[1.25px] border-white/85 bg-[rgb(88_47_132/0.72)] py-2.5 pr-3 pl-[18px] text-white shadow-[0_14px_36px_rgb(20_0_56/0.38),inset_0_0_30px_rgb(66_0_128/0.2)] backdrop-blur-md dark:border-white/30"
    >
      <GlassLayer material="tinted" />
      <div className="relative flex flex-col gap-0.5 leading-[1.25] whitespace-nowrap">
        <p className="text-[15px] font-medium">{title}</p>
        <p className="text-[13px]">{description}</p>
      </div>
      <div className="relative flex gap-[18px]">
        {["Undo", "Edit"].map((label) => (
          <button
            key={label}
            type="button"
            className="flex h-11 w-12 items-center justify-center rounded-full text-[15px] leading-[1.25] font-medium outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-white/60"
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Set-up forms                                                                */
/* -------------------------------------------------------------------------- */

/** "Build muscle   from your profile": a value with its grey hint. */
export function FieldText({ value, hint, muted = false }: { value: React.ReactNode; hint?: React.ReactNode; muted?: boolean }) {
  return (
    <span className={cn("inline-flex items-baseline gap-2 font-normal whitespace-nowrap", muted && "opacity-40")}>
      <span className="text-sm leading-5 text-foreground">{value}</span>
      {hint ? <span className="text-xs leading-5 text-subtle">{hint}</span> : null}
    </span>
  )
}

/** A set-up choice: a glass select, 290 wide, its value shown with a hint. */
export function SetupSelect({
  label,
  options,
  defaultValue,
}: {
  /** Spoken name of the field. */
  label: string
  options: GlassSelectOption[]
  defaultValue: string
}) {
  return (
    <GlassSelect
      label={<span className="sr-only">{label}</span>}
      options={options}
      defaultValue={defaultValue}
      className="w-[290px] gap-0"
    />
  )
}

/** A date field in the same pill as the selects, with a calendar at the end. */
export function SetupDate({
  label,
  value,
  hint,
}: {
  label: string
  /** The date, or nothing to show "DD / MM / YYYY". */
  value?: string
  hint: string
}) {
  return (
    <button
      type="button"
      aria-label={`${label}${value ? `, ${value}` : ""}`}
      className="flex h-12 w-[290px] items-center justify-between rounded-full border border-black/10 bg-white/60 px-5 text-subtle outline-none focus-visible:ring-2 focus-visible:ring-brand/40 dark:border-white/15 dark:bg-white/10"
    >
      <FieldText value={value ?? "DD / MM / YYYY"} hint={hint} muted={!value} />
      <CalendarDays className="size-[18px]" aria-hidden="true" />
    </button>
  )
}

/**
 * A set-up page: centred title and lead, the fields from y = 375, a note
 * under them and the main action at y = 665.
 */
export function SetupPage({
  title,
  lead,
  note,
  action,
  children,
}: {
  title: React.ReactNode
  lead: string
  note: string
  action: string
  children: React.ReactNode
}) {
  return (
    <PlansScene>
      <PageTitle className="absolute top-[187px] left-1/2 w-[248px] -translate-x-1/2 text-center">{title}</PageTitle>
      <PageLead className="absolute top-[287px] left-1/2 w-[313px] -translate-x-1/2 text-center leading-normal">{lead}</PageLead>
      <div className="absolute top-[375px] left-1/2 flex w-[313px] -translate-x-1/2 flex-col items-center gap-3">
        {children}
        <p className="mt-0.5 text-center text-[13px] leading-normal text-subtle">{note}</p>
      </div>
      <PredictButton className="absolute top-[665px] left-1/2 w-[290px] -translate-x-1/2">{action}</PredictButton>
    </PlansScene>
  )
}
