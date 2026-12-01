import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CardNote, CareCard, CarePage, DataKindSwitches } from "./parts"

export const title = "Sharing with your clinic"

// Figma 1282:62483: what Mehta Health can see, one switch per kind of data (mood off), the note on whole kinds, and Disconnect.
export default function SharingWithYourClinic() {
  return (
    <CarePage>
      <CareCard title="Mehta Health" description="Dr. Mehta and Dr. Rao" className="gap-3">
        <DataKindSwitches
          kinds={[
            { label: "Blood reports", on: true },
            { label: "Wearable data", on: true },
            { label: "Medicines", on: true },
            { label: "Food", on: true },
            { label: "Exercise", on: true },
            { label: "Mood", on: false },
            { label: "Messages", description: "Who can read, and each read, is in Access log", on: true },
          ]}
        />
        <CardNote className="w-[288px]">
          Not shared: mood. A kind is shared whole: Medicines means every medicine, supplement, trial and
          self-started drug, with who started it. Off hides that kind at once, past readings too. Shared visit
          pages and reviews stay.
        </CardNote>
        <PredictButton variant="accent" className="w-[290px]">
          Disconnect from this clinic
        </PredictButton>
      </CareCard>
    </CarePage>
  )
}
