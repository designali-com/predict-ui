import { CreditCardIcon } from "lucide-react"

import { CareConfirmation, CarePage } from "./parts"

export const title = "Payment: failed"

// Figma 1282:62346: the payment did not go through, nothing is paid and times are not held; Try again or Choose another time.
export default function PaymentFailed() {
  return (
    <CarePage>
      <CareConfirmation
        top={209}
        icon={<CreditCardIcon strokeWidth={1.5} />}
        title="The payment did not go through"
        text="Nothing is recorded as paid. Offered times are not held."
        primary="Try again"
        secondary="Choose another time"
      />
    </CarePage>
  )
}
