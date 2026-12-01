import { CardHeading } from "@workspace/ui/predict/app/care"

import { CardAction, CareCard, CareNote, CareScene, NoteCard } from "./parts"

export const title = "5 Before a visit"

// Figma 1281:61408: the page for Dr. Mehta before Thu, 3 Dec: what changed, my next step, questions and medicines, each editable, then Share.
export default function BeforeAVisit() {
  return (
    <CareScene>
      <CareCard className="gap-3">
        <CardHeading title="For Dr. Mehta" description="Before Thu, 3 Dec. Check it before you share." />
        <NoteCard title="What changed" action="Edit">
          From your 12 Nov report, Apollo Diagnostics: 24 markers, 22 in your lab&apos;s range, 1 above (LDL 102
          mg/dL), 1 waiting (ferritin 88, unit unclear). Vitamin D was 18 ng/mL in Jun 2026, 31 in Nov 2026.
        </NoteCard>
        <NoteCard title="My next step" action="Edit">
          Ask Dr. Mehta about LDL, Thu 3 Dec
        </NoteCard>
        <NoteCard title="Questions" action="Edit">
          Why is my LDL above my lab&apos;s range? Do I need to repeat ferritin?
        </NoteCard>
        <NoteCard title="Medicines" action="Add">
          Vitamin D, 60,000 IU weekly, prescribed by Dr. Mehta. Magnesium, started by Rohan. GLP-1, started by Rohan,
          week 2.
        </NoteCard>
        <CareNote>Your own summary, not a diagnosis. Nothing is shared until you tap Share.</CareNote>
        <CardAction>Share with Dr. Mehta</CardAction>
      </CareCard>
    </CareScene>
  )
}
