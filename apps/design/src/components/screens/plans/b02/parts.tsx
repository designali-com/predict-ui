"use client"

import * as React from "react"
import { Heart } from "lucide-react"

import { GlassCard } from "@workspace/ui/components/liquid-glass"
import { cn } from "@workspace/ui/lib/utils"
import { AppDock } from "@workspace/ui/predict/app/app-dock"
import { BackButton, VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile, PersonAvatar } from "@workspace/ui/predict/app/person-avatar"
import {
  MealCard,
  PlanCalendarIcon,
  PlanCutleryIcon,
  PlanHeader,
  PlanMoreButton,
  PlanPersonIcon,
  PlanPillIcon,
  PlanPulseIcon,
  PlanShieldIcon,
  PlanSparkIcon,
  PlanTile,
  PlanTileText,
  PlanTileTitle,
} from "@workspace/ui/predict/app/plans"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import { GlassSurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"

// Shared parts of the "Proposed Plans" frames (batch b02): the plans page
// (back button, Rohan's avatar, the glass plan card, the dock), the rows of
// the plan list, the frosted bottom sheet and the dark "plan ended" toast.

/* -------------------------------------------------------------------------- */
/* Page                                                                        */
/* -------------------------------------------------------------------------- */

/**
 * The plans page: back button and avatar at the top, content scrolling from
 * y = 147 under them, the violet fade and the dock at the bottom. `overlay`
 * sits above everything (a sheet, a toast).
 */
function PlansPage({
  children,
  overlay,
  dock = true,
  contentClassName,
}: {
  children: React.ReactNode
  overlay?: React.ReactNode
  dock?: boolean
  contentClassName?: string
}) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" />
      <div
        className={cn(
          "absolute inset-0 overflow-y-auto pt-[147px] pb-[130px] [scrollbar-width:none]",
          contentClassName
        )}
      >
        {children}
      </div>
      <BackButton className="absolute top-[59px] left-[37px] z-20 size-11" />
      <PersonAvatar
        name="Rohan"
        src={APP_ASSETS.avatarRohan}
        size="lg"
        className="absolute top-[51px] right-[47px] z-20"
      />
      {dock ? <AppDock active="today" /> : null}
      {overlay}
    </Screen>
  )
}

/** The 346px glass card plans sit in: lavender wash, violet inner glow, 32px corners. */
function PlanCard({ className, ...props }: React.ComponentProps<typeof GlassSurfaceCard>) {
  return (
    <GlassSurfaceCard
      className={cn(
        "mx-auto w-[346px] items-stretch gap-[19px] rounded-[32px] p-6 shadow-surface",
        className
      )}
      {...props}
    />
  )
}

/** "Nutrition today / About 28 g so far…" with the three-dot More button. */
function PlanCardHeaderMore({ title, description }: { title: string; description: string }) {
  return <PlanHeader title={title} description={description} action={<PlanMoreButton />} />
}

/** A lavender tile: a 17px title and a grey line ("Stays on / Your dose record…"). */
function InfoTile({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <PlanTile padding="lg" className="gap-1">
      <PlanTileTitle>{title}</PlanTileTitle>
      <PlanTileText>{children}</PlanTileText>
    </PlanTile>
  )
}

/** A note tile: a violet title over black text ("Talk to a doctor"). */
function NoteTile({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <PlanTile padding="xl">
      <PlanTileTitle tone="brand">{title}</PlanTileTitle>
      <PlanTileText tone="default">{children}</PlanTileText>
    </PlanTile>
  )
}

/* -------------------------------------------------------------------------- */
/* Plan list                                                                   */
/* -------------------------------------------------------------------------- */

type PlanKey = "ldl" | "retest" | "nutrition" | "exercise" | "glp1" | "vitaminD" | "magnesium" | "modes"

const PLAN_ROWS: Record<
  PlanKey,
  { icon: React.ReactNode; title: string; description: string; meta?: string; markTaken?: boolean }
> = {
  ldl: { icon: <PlanPersonIcon />, title: "Ask Dr. Mehta about LDL", description: "Thu 3 Dec. From your 12 Nov report" },
  retest: { icon: <PlanCalendarIcon />, title: "Retest Vitamin D", description: "Reminder, your 12 Nov report", meta: "March" },
  nutrition: { icon: <PlanCutleryIcon />, title: "Nutrition", description: "Predict’s draft, from your profile", meta: "Day 4" },
  exercise: { icon: <PlanPulseIcon />, title: "Exercise programme", description: "From your clinic", meta: "2 of 3 done" },
  glp1: { icon: <PlanPillIcon />, title: "GLP-1 support", description: "You started it. Check-in Sunday", meta: "Week 2" },
  vitaminD: { icon: <PlanPillIcon />, title: "Vitamin D", description: "Prescribed by Dr. Mehta", meta: "Sun 29 Nov" },
  magnesium: { icon: <PlanSparkIcon />, title: "Magnesium trial", description: "You started it. Day 12 of 28", markTaken: true },
  modes: { icon: <PlanShieldIcon />, title: "Modes", description: "You set it", meta: "Steady" },
}

/** The rows of the plan list, in the order given. */
function PlanRows({ plans, className }: { plans: PlanKey[]; className?: string }) {
  const [taken, setTaken] = React.useState(false)
  return (
    <ListGroup className={cn("gap-2.5", className)}>
      {plans.map((key) => {
        const row = PLAN_ROWS[key]
        const leading = <IconTile>{row.icon}</IconTile>
        if (row.markTaken) {
          return (
            <ListRow
              key={key}
              static
              leading={leading}
              title={row.title}
              description={row.description}
              className="py-1"
              trailing={
                <PredictButton
                  variant="accent"
                  size="md"
                  aria-pressed={taken}
                  onClick={() => setTaken((t) => !t)}
                  className="text-sm font-medium"
                >
                  {taken ? "Taken" : "Mark taken"}
                </PredictButton>
              }
            />
          )
        }
        return (
          <ListRow
            key={key}
            leading={leading}
            title={row.title}
            description={row.description}
            meta={row.meta}
            className="py-1"
          />
        )
      })}
    </ListGroup>
  )
}

/** A mode or option row: icon tile, title, a grey line, "On" / "Off" and a chevron. */
function OptionRow({
  icon,
  title,
  description,
  meta,
  chevron = true,
}: {
  icon: React.ReactNode
  title: string
  description: string
  meta?: string
  chevron?: boolean
}) {
  return (
    <ListRow
      leading={<IconTile>{icon}</IconTile>}
      title={title}
      description={description}
      meta={meta}
      chevron={chevron}
    />
  )
}

/* -------------------------------------------------------------------------- */
/* Nutrition set by a doctor                                                   */
/* -------------------------------------------------------------------------- */

/** "Nutrition today": the day's meals and Dr. Rao's targets. */
function NutritionTodayCard() {
  return (
    <PlanCard className="gap-3">
      <PlanCardHeaderMore title="Nutrition today" description="About 28 g so far. Targets by Dr. Rao." />
      <div className="flex flex-col gap-2">
        <MealCard meal="Breakfast" detail="Paneer bhurji, about 28 g protein" />
        <MealCard meal="Lunch" detail="Due now. Your usual, about 24 g protein" />
        <MealCard meal="Snack" detail="Roasted chana, 4:00 pm" />
        <MealCard meal="Dinner" detail="8:30 pm, not logged yet" />
        <InfoTile title="Targets from Dr. Rao">Predict’s draft is replaced. To change a target, ask Dr. Rao.</InfoTile>
      </div>
      <PredictButton block>Log a meal</PredictButton>
      <PredictButton variant="accent" block className="text-base">
        Ask for a change
      </PredictButton>
    </PlanCard>
  )
}

/* -------------------------------------------------------------------------- */
/* Bottom sheet and toast                                                      */
/* -------------------------------------------------------------------------- */

/**
 * The frosted sheet rising from the bottom edge: grabber, an 18px title and
 * "Close". `top` is where it starts, in px.
 */
function PlanSheet({
  title,
  top,
  children,
  className,
}: {
  title: string
  top: number
  children: React.ReactNode
  className?: string
}) {
  const titleId = React.useId()
  return (
    <GlassCard
      role="dialog"
      aria-labelledby={titleId}
      tint={0.6}
      blur={14}
      className={cn(
        "absolute inset-x-0 bottom-0 z-50 flex flex-col items-center gap-[15px] rounded-t-[40px] rounded-b-none px-[30px] py-5 shadow-surface",
        className
      )}
      style={{ top }}
    >
      <span aria-hidden className="h-[7px] w-[149px] shrink-0 rounded-full bg-brand/50 dark:bg-primary/50" />
      <div className="flex w-full items-center justify-between">
        <h2 id={titleId} className="text-lg leading-[1.25] font-medium">
          {title}
        </h2>
        <button
          type="button"
          className="flex h-11 w-12 items-center justify-center rounded-full text-[15px] leading-[1.25] text-brand outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary"
        >
          Close
        </button>
      </div>
      {children}
    </GlassCard>
  )
}

/** The dark violet toast with white text and an action ("Nutrition plan ended / Undo"). */
function DarkToast({
  title,
  description,
  action,
  onAction,
  className,
}: {
  title: string
  description: string
  action: string
  onAction?: () => void
  className?: string
}) {
  return (
    <GlassCard
      material="tinted"
      role="status"
      aria-live="polite"
      className={cn(
        "z-50 flex h-[74px] items-center justify-between rounded-[26px] border-[1.25px] border-white/85 bg-[rgb(84_38_140/0.78)] py-2.5 pr-3 pl-[18px] text-white shadow-[0_14px_36px_rgb(20_0_56/0.38),inset_0_0_30px_rgb(66_0_128/0.2)] dark:border-white/30",
        className
      )}
    >
      <div className="flex flex-col gap-0.5 leading-[1.25] whitespace-nowrap">
        <p className="text-[15px] font-medium">{title}</p>
        <p className="text-[13px]">{description}</p>
      </div>
      <button
        type="button"
        onClick={onAction}
        className="flex h-11 w-12 items-center justify-center rounded-full text-[15px] leading-[1.25] font-medium outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-white/60"
      >
        {action}
      </button>
    </GlassCard>
  )
}

/** Lucide heart at the plan icons' size and weight: Recover. */
function RecoverIcon() {
  return <Heart aria-hidden strokeWidth={2} className="size-5" />
}

export {
  DarkToast,
  InfoTile,
  NoteTile,
  NutritionTodayCard,
  OptionRow,
  PlanCard,
  PlanCardHeaderMore,
  PlanRows,
  PlanSheet,
  PlansPage,
  RecoverIcon,
  type PlanKey,
}
