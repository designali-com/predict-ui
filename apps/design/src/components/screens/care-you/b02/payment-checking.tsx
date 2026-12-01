import { ClockIcon } from "lucide-react"

import { CareConfirmation, CarePage } from "./parts"

export const title = "Payment: checking"

// Figma 1282:62275: back from Razorpay, Predict checks the order, with Check again and Back to payment.
export default function PaymentChecking() {
  return (
    <CarePage>
      <CareConfirmation
        top={223}
        icon={<ClockIcon strokeWidth={1.5} />}
        title="Checking your payment"
        text="Finish paying on the Razorpay page. When you come back, Predict checks this order."
        primary="Check again"
        secondary="Back to payment"
      />
    </CarePage>
  )
}
