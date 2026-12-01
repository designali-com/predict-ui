"use client"

import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { BookingsCard, CarePage, PickerField, RisingSheet } from "./parts"

export const title = "Move a booking"

// Figma 1282:63266: the Move your visit sheet over My bookings, a new day and its free times, and Move to Fri, 4 Dec.
export default function MoveABooking() {
  const times = ["10:30 am", "11:00 am", "4:15 pm"]
  const [time, setTime] = React.useState("11:00 am")
  return (
    <CarePage>
      <BookingsCard />
      <RisingSheet top={534} title="Move your visit">
        <p className="w-full text-sm leading-[1.25] text-subtle">How you meet and your clinician stay the same.</p>
        <PickerField label="Day" value="Fri, 4 Dec" icon="calendar" />
        <div role="radiogroup" aria-label="Time" className="flex gap-2">
          {times.map((t) => {
            const selected = t === time
            return (
              <button
                key={t}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setTime(t)}
                className={cn(
                  "rounded-full px-[15px] py-3 text-sm leading-[1.25] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/40",
                  selected
                    ? "border-[1.5px] border-brand bg-lavender font-medium text-brand dark:border-primary dark:text-primary"
                    : "border border-black/20 text-foreground hover:bg-lavender/40 dark:border-white/20"
                )}
              >
                {t}
              </button>
            )
          })}
        </div>
        <PredictButton block>Move to Fri, 4 Dec</PredictButton>
      </RisingSheet>
    </CarePage>
  )
}
