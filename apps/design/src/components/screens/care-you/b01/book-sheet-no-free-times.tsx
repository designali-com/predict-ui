"use client"

import { CalendarDaysIcon } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { BookSheet, CareScene, CareTeamCard, SheetField, SheetSelect } from "./parts"

export const title = "Book sheet: no free times"

// Figma 1282:62152: the Book a visit sheet when the chosen day has no free times: use the next one (Mon, 7 Dec) or pick another day.
export default function BookSheetNoFreeTimes() {
  return (
    <CareScene dock={false}>
      <CareTeamCard />
      <BookSheet top={448}>
        <SheetSelect
          label="Doctor"
          outlined
          defaultValue="mehta"
          options={[
            { value: "mehta", label: "Dr. Mehta, physician" },
            { value: "rao", label: "Dr. Rao, nutrition" },
          ]}
        />
        <SheetField label="Day" value="Sun, 6 Dec" icon={<CalendarDaysIcon strokeWidth={1.5} />} />
        <p className="w-full text-[15px] leading-[1.25] text-foreground">
          No times are open that day. The next one is Mon, 7 Dec at 10:30 am.
        </p>
        <PredictButton block>Use Mon, 7 Dec</PredictButton>
        <PredictButton variant="accent" block className="text-base">
          Pick another day
        </PredictButton>
      </BookSheet>
    </CareScene>
  )
}
