import { AppInput } from "@workspace/ui/predict/app/app-field"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CareCard, CarePage, FieldCaption } from "./parts"

export const title = "Blood test: address"

// Figma 1282:62817: where should we come, the four address fields filled in, and Choose a time.
export default function BloodTestAddress() {
  const fields = [
    { id: "flat", label: "House or flat, and building", value: "Flat 4, Example House" },
    { id: "area", label: "Area or locality", value: "Example Road" },
    { id: "city", label: "City", value: "Pune" },
    { id: "pin", label: "PIN code", value: "411001" },
  ]
  return (
    <CarePage>
      <CareCard title="Where should we come?" description="Your care team can see this address.">
        {fields.map((field) => (
          <div key={field.id} className="contents">
            <FieldCaption htmlFor={`address-${field.id}`}>{field.label}</FieldCaption>
            <AppInput
              id={`address-${field.id}`}
              defaultValue={field.value}
              inputMode={field.id === "pin" ? "numeric" : undefined}
              className="w-[290px] border-black/20 bg-transparent"
            />
          </div>
        ))}
        <PredictButton className="w-[290px]">Choose a time</PredictButton>
      </CareCard>
    </CarePage>
  )
}
