import { CreditCardIcon } from "lucide-react"

import { CareConfirmation, CarePage } from "./parts"

export const title = "Payment: nothing recorded"

// Figma 1282:62415: no payment is recorded yet, with Check again and Back to the visit.
export default function PaymentNothingRecorded() {
  return (
    <CarePage>
      <CareConfirmation
        top={231}
        icon={<CreditCardIcon strokeWidth={1.5} />}
        title={<span className="mx-auto block w-[272px]">No payment is recorded yet</span>}
        text="If you paid, check again shortly."
        primary="Check again"
        secondary="Back to the visit"
      />
    </CarePage>
  )
}
