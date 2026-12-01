"use client"

import { ChoiceChip, ChoiceGroup } from "@workspace/ui/predict/app/clinician"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CardNote, CardTitle, DoctorCard, DoctorScene } from "./parts"

export const title = "After-visit note"

// Figma 1270:7974: the note after Rohan's video visit: what he will read, a reminder to keep, Send to Rohan or Save draft.
export default function AfterVisitNote() {
  return (
    <DoctorScene header="back" top={138}>
      <DoctorCard>
        <CardTitle title="After the visit" lead="Rohan K. Thu, 3 Dec, 10:30 am, video" />
        <label className="flex flex-col gap-1.5">
          <span className="text-[13px] leading-[1.25] font-medium text-subtle">What I want Rohan to read</span>
          <textarea
            placeholder="In your own words"
            className="h-[120px] resize-none rounded-[16px] border border-[#dadada] outline-none focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/20 bg-tint p-4 text-base text-foreground placeholder:text-subtle dark:border-white/15"
          />
        </label>
        <ChoiceGroup label="Reminder for Rohan">
          <ChoiceChip value="retest-vitamin-d">Retest Vitamin D in March</ChoiceChip>
          <ChoiceChip value="none">None</ChoiceChip>
        </ChoiceGroup>
      </DoctorCard>
      <DoctorCard>
        <CardNote title="Rohan will read">
          Your words, your name, role and registration number, and the reminder you keep. What they asked, Ask Dr. Mehta
          about LDL, shows as done.
        </CardNote>
        <PredictButton block>Send to Rohan</PredictButton>
        <PredictButton variant="accent" block className="text-sm">
          Save draft
        </PredictButton>
      </DoctorCard>
    </DoctorScene>
  )
}
