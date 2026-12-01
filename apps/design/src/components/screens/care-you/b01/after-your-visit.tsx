import { CardHeading } from "@workspace/ui/predict/app/care"

import { CardAction, CareCard, CareScene, NoteCard } from "./parts"

export const title = "After your visit"

// Figma 1281:61603: after the visit with Dr. Mehta: what the doctor wrote, what you asked, a reminder and the shared page, then book or message again.
export default function AfterYourVisit() {
  return (
    <CareScene>
      <CareCard className="gap-3">
        <CardHeading title="After your visit" description="Dr. Mehta, Thu, 3 Dec" />
        <NoteCard title="What Dr. Mehta wrote" className="p-[18px]">
          Dr. Mehta&apos;s own words show here.
        </NoteCard>
        <NoteCard title="You asked" className="p-[18px]">
          Ask Dr. Mehta about LDL, Thu 3 Dec. Done.
        </NoteCard>
        <NoteCard title="Reminder" className="p-[18px]">
          Retest Vitamin D in March
        </NoteCard>
        <NoteCard title="Page you shared" className="p-[18px]">
          Opened by Dr. Mehta. It stays as it was.
        </NoteCard>
        <CardAction>Book with Dr. Mehta</CardAction>
        <CardAction variant="accent" className="text-base">
          Message Dr. Mehta
        </CardAction>
      </CareCard>
    </CareScene>
  )
}
