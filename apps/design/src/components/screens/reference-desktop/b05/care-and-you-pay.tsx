import { ClipboardListIcon, CreditCardIcon, SyringeIcon } from "lucide-react"

import { ActionRow, DesktopPage, GoodToKnow, PrimaryAction, RowsCard, SplitLayout } from "./parts"

export const title = "Care and You / Pay"

// Figma 903:13305: "Pay" for the 24-marker blood panel: panel, collection and total, then Pay now.
export default function CareAndYouPay() {
  return (
    <DesktopPage>
      <SplitLayout
        title="Pay"
        lead="Blood panel, 24 markers."
        side={<GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>}
      >
        <RowsCard
          label="Order summary"
          rows={[
            { icon: <ClipboardListIcon />, title: "Panel", meta: "Rs 2,499" },
            { icon: <SyringeIcon />, title: "Collection", meta: "Rs 0" },
            { icon: <CreditCardIcon />, title: "Total", meta: "Rs 2,499" },
          ]}
        />
        <ActionRow>
          <PrimaryAction>Pay now</PrimaryAction>
        </ActionRow>
      </SplitLayout>
    </DesktopPage>
  )
}
