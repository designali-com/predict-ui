import { CreditCardIcon, FileTextIcon } from "lucide-react"

import { CardHeading } from "@workspace/ui/predict/app/care"
import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"

import { CardAction, CareCard, CareScene } from "./parts"

export const title = "3 Payment page"

// Figma 1281:61121: Pay with Razorpay: the visit with Dr. Mehta, UPI or card, and Pay Rs 000.
export default function PaymentPage() {
  return (
    <CareScene>
      <CareCard>
        <CardHeading title="Pay" description="Razorpay, in your browser" />
        <ListGroup className="w-full gap-[19px]">
          <ListRow
            static
            leading={
              <IconTile>
                <FileTextIcon strokeWidth={1.5} />
              </IconTile>
            }
            title="Visit, Dr. Mehta"
            meta="Rs 000"
          />
          <ListRow
            leading={
              <IconTile>
                <CreditCardIcon strokeWidth={1.5} />
              </IconTile>
            }
            title="UPI"
            meta="Choose"
          />
          <ListRow
            leading={
              <IconTile>
                <CreditCardIcon strokeWidth={1.5} />
              </IconTile>
            }
            title="Card"
            meta="Choose"
          />
        </ListGroup>
        <CardAction className="w-[300px]">Pay Rs 000</CardAction>
      </CareCard>
    </CareScene>
  )
}
