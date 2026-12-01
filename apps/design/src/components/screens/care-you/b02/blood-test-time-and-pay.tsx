import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CareCard, CarePage, FieldCaption, PickerField } from "./parts"

export const title = "Blood test: time and pay"

// Figma 1282:62895: collection day and time (not held until the clinic confirms), the total, and Pay Rs 2,499.
export default function BloodTestTimeAndPay() {
  const lines = [
    { label: "Blood panel", amount: "Rs 2,499" },
    { label: "Home collection", amount: "Rs 0" },
    { label: "Total", amount: "Rs 2,499" },
  ]
  return (
    <CarePage>
      <CareCard
        title="Collection time"
        description={<span className="block w-[197px] leading-4">Offered times are not held. Your clinic confirms one.</span>}
      >
        <FieldCaption>Day</FieldCaption>
        <PickerField label="Day" value="Thu, 26 Nov" icon="calendar" className="w-[290px]" />
        <FieldCaption>Time</FieldCaption>
        <PickerField label="Time" value="7:00 to 9:00 am" className="w-[290px]" />
        <dl className="flex w-[290px] flex-col gap-2.5 text-base leading-[1.25] text-foreground">
          {lines.map((line) => (
            <div key={line.label} className="flex items-center justify-between">
              <dt>{line.label}</dt>
              <dd className="font-medium">{line.amount}</dd>
            </div>
          ))}
        </dl>
        <PredictButton className="w-[290px]">Pay Rs 2,499</PredictButton>
      </CareCard>
    </CarePage>
  )
}
