import { CreditCard, FileText, Link2 } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CardRows, FamilyCard, FamilyPage } from "./parts"

export const title = "iPhone 18 Pro - 202"

// Figma 927:1336: on Twin, Pay for a blood panel of 24 markers: Panel
// Rs 2,499, Collection Rs 0, Total Rs 2,499, and Pay now further down.

export default function IPhone18Pro202() {
  return (
    <FamilyPage>
      <FamilyCard title="Pay" detail="Blood panel, 24 markers." className="gap-4">
        <CardRows
          rows={[
            { icon: <FileText strokeWidth={1.75} />, title: "Panel", meta: "Rs 2,499" },
            { icon: <Link2 strokeWidth={1.75} />, title: "Collection", meta: "Rs 0" },
            { icon: <CreditCard strokeWidth={1.75} />, title: "Total", meta: "Rs 2,499" },
          ]}
        />
      </FamilyCard>
      <PredictButton className="mt-[170px] w-[300px]">Pay now</PredictButton>
    </FamilyPage>
  )
}
