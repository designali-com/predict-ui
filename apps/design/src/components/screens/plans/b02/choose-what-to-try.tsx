"use client"

import * as React from "react"
import { CalendarDays, ChevronDown } from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"
import { PageLead, PageTitle } from "@workspace/ui/predict/app/app-page"
import { ListGroup } from "@workspace/ui/predict/app/list-row"
import { PlanPillIcon, PlanSparkIcon } from "@workspace/ui/predict/app/plans"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { OptionRow, PlanSheet, PlansPage } from "./parts"

export const title = "Choose what to try"

// Figma 1278:58310: Set up your trial, filled in (28 days, Magnesium, starts today,
// total sleep as the main result), with the "Choose what to try" sheet open over it.

/** A pill field of the trial set-up: a value and a grey hint, with a chevron or a calendar. */
function TrialField({
  value,
  hint,
  icon = "chevron",
  className,
}: {
  value: string
  hint: string
  icon?: "chevron" | "calendar"
  className?: string
}) {
  return (
    <button
      type="button"
      className={cn(
        "flex h-12 w-[290px] items-center justify-between rounded-full border border-black/10 bg-background px-6 outline-none hover:bg-tint focus-visible:ring-2 focus-visible:ring-brand/40 dark:border-white/15",
        className
      )}
    >
      <span className="flex items-baseline gap-3 whitespace-nowrap">
        <span className="text-sm leading-5 text-foreground">{value}</span>
        <span className="text-xs leading-5 text-subtle">{hint}</span>
      </span>
      {icon === "chevron" ? (
        <ChevronDown aria-hidden className="size-5 text-subtle" strokeWidth={1.5} />
      ) : (
        <CalendarDays aria-hidden className="size-[18px] text-subtle" strokeWidth={1.5} />
      )}
    </button>
  )
}

export default function ChooseWhatToTry() {
  return (
    <PlansPage
      dock={false}
      contentClassName="pt-0"
      overlay={
        <PlanSheet title="Choose what to try" top={442}>
          <ListGroup className="w-full gap-[15px]">
            <OptionRow icon={<PlanSparkIcon />} title="Magnesium" description="You added it" meta="Chosen" />
            <OptionRow
              icon={<PlanSparkIcon />}
              title="Vitamin D"
              description="Prescribed by Dr. Mehta"
              meta="Not for trials"
              chevron={false}
            />
            <OptionRow icon={<PlanPillIcon />} title="Another supplement" description="Search by name" meta="Search" />
            <OptionRow icon={<PlanSparkIcon />} title="Predict +" description="A product we sell" meta="See" />
          </ListGroup>
        </PlanSheet>
      }
    >
      <div className="relative h-[874px]">
        <PageTitle className="absolute top-[187px] left-1/2 w-[248px] -translate-x-1/2 text-center">
          Set up your trial
        </PageTitle>
        <PageLead className="absolute top-[287px] left-1/2 w-[313px] -translate-x-1/2 text-center">
          Filled in for you. Change what is wrong.
        </PageLead>
        <div className="absolute top-[375px] left-1/2 flex -translate-x-1/2 flex-col gap-3">
          <TrialField value="28 days" hint="trial length" />
          <TrialField value="Magnesium" hint="you added it" />
          <TrialField value="25 Nov 2026" hint="starts today" icon="calendar" />
          <TrialField value="Total sleep" hint="main result, your watch" />
        </div>
        <p className="absolute top-[618px] left-1/2 w-[313px] -translate-x-1/2 text-center text-[13px] text-subtle">
          Judged against your nights before it.
        </p>
        <PredictButton className="absolute top-[665px] left-1/2 w-[290px] -translate-x-1/2">Start trial</PredictButton>
      </div>
    </PlansPage>
  )
}
