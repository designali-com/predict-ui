import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CardNote, CareCard, CarePage, DataKindSwitches, PickerField } from "./parts"

export const title = "Clinic invite"

// Figma 1282:62589: Mehta Health invites you, the invite code, every kind of data off until you choose, and Connect.
export default function ClinicInvite() {
  return (
    <CarePage>
      <CareCard title="Mehta Health invites you" description="Scan the QR or type the code" className="gap-3">
        <PickerField label="Invite code" value="000 000" />
        <DataKindSwitches
          kinds={[
            { label: "Blood reports", on: false },
            { label: "Wearable data", on: false },
            { label: "Medicines", on: false },
            { label: "Food", on: false },
            { label: "Exercise", on: false },
            { label: "Mood", on: false },
            { label: "Messages", on: false },
          ]}
        />
        <CardNote>
          A kind is shared whole: Medicines means every medicine, supplement, trial and self-started drug, with
          who started it. The doctor reads which kinds are off.
        </CardNote>
        <PredictButton className="w-[290px]">Connect</PredictButton>
      </CareCard>
    </CarePage>
  )
}
