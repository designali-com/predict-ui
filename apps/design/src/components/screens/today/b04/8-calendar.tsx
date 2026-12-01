"use client"

import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

import { DayCard, TodayScene } from "./parts"

export const title = "8 Calendar"

// Figma 1207:8462: November 2026 as a month. Days with something in them are
// lavender, the 13th is dashed, today is violet; past the history and ahead of
// today the numbers are faint.

const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"]
/** 1 November 2026 is a Sunday: six blanks before it in a Monday-first week. */
const LEAD = 6
const DAYS_IN_MONTH = 30
const TODAY = 25
const FIRST_DAY = 4
const DASHED = 13

type DayState = "faint" | "filled" | "dashed" | "today"

function dayState(day: number): DayState {
  if (day === TODAY) return "today"
  if (day === DASHED) return "dashed"
  if (day < FIRST_DAY || day > TODAY) return "faint"
  return "filled"
}

export default function Calendar() {
  const [selected, setSelected] = React.useState<number | null>(null)
  const cells: (number | null)[] = [
    ...Array.from({ length: LEAD }, () => null),
    ...Array.from({ length: DAYS_IN_MONTH }, (_, i) => i + 1),
  ]
  while (cells.length % 7) cells.push(null)

  return (
    <TodayScene bodyTop={371}>
      <DayCard title="November 2026">
        <div role="grid" aria-label="November 2026" className="flex w-full flex-col gap-[3px]">
          <div role="row" className="grid grid-cols-7">
            {WEEKDAYS.map((d, i) => (
              <span key={i} role="columnheader" className="flex h-5 justify-center text-xs leading-[1.25] text-subtle">
                {d}
              </span>
            ))}
          </div>
          {Array.from({ length: cells.length / 7 }, (_, w) => (
            <div key={w} role="row" className="grid grid-cols-7">
              {cells.slice(w * 7, w * 7 + 7).map((day, i) => {
                if (day === null) return <span key={i} role="gridcell" className="size-11" />
                const state = dayState(day)
                const isSelected = selected === day
                return (
                  <span key={i} role="gridcell" className="flex size-11 items-center justify-center">
                    <button
                      type="button"
                      disabled={state === "faint"}
                      aria-current={state === "today" ? "date" : undefined}
                      aria-pressed={isSelected}
                      aria-label={`${day} November`}
                      onClick={() => setSelected(day)}
                      className={cn(
                        "flex size-[38px] items-center justify-center rounded-full text-sm leading-[1.25] font-medium tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
                        state === "faint" && "text-foreground/40",
                        state === "filled" && "bg-lavender text-foreground dark:bg-white/10",
                        state === "dashed" && "border-[1.5px] border-dashed border-brand text-foreground dark:border-primary",
                        state === "today" && "bg-brand text-white",
                        isSelected && state !== "today" && "ring-2 ring-brand/50"
                      )}
                    >
                      {day}
                    </button>
                  </span>
                )
              })}
            </div>
          ))}
        </div>
        <p className="w-full text-sm leading-[1.25] text-subtle">Tap a day to open it. An open day is a space.</p>
      </DayCard>
    </TodayScene>
  )
}
