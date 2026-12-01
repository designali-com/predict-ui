import { Utensils } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { BodyCard } from "../b01/parts"
import { TodayScene } from "./parts"

export const title = "4 A log, opened"

// Figma 1207:7808: a logged lunch opened from the day card. It sits over the
// body in place of the brief, with Edit and Delete.
export default function ALogOpened() {
  return (
    <TodayScene chips={{ muscle: 362, twin: 452, muscleLeft: 230 }} brief={false}>
      <BodyCard role="dialog" aria-label="Lunch, Tue 24 Nov" className="top-[533px] items-start">
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-2">
            <Utensils className="size-5" strokeWidth={1.5} aria-hidden />
            <h2 className="text-lg leading-[1.25] font-medium whitespace-nowrap">Lunch, Tue 24 Nov</h2>
          </div>
          <button
            type="button"
            className="-my-2 flex h-11 w-12 items-center justify-end rounded-full text-[15px] leading-[1.25] outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            Close
          </button>
        </div>
        <p className="text-[15px] leading-[1.25]">Dal, rice, curd. About 24 g protein.</p>
        <PredictButton variant="accent" block>
          Edit
        </PredictButton>
        <PredictButton variant="on-dark" block>
          Delete
        </PredictButton>
      </BodyCard>
    </TodayScene>
  )
}
