import { BedSingle } from "lucide-react"

import { DesktopPage, WideLayout } from "../b03/parts"
import { GoodToKnow, PLACEHOLDER, RowsCard } from "./parts"

export const title = "Wearable: DXA (reserved) / DXA overview (reserved)"

// Figma 903:22148: the DXA scan page, reserved for later: body fat and lean mass, both not available.
export default function WearableDxaReservedDxaOverviewReserved() {
  return (
    <DesktopPage active="today">
      <WideLayout title="DXA scan" lead="Reserved for later" side={<GoodToKnow>{PLACEHOLDER}</GoodToKnow>}>
        <RowsCard
          rows={[
            { icon: <BedSingle />, title: "Body fat", meta: "Not available" },
            { icon: <BedSingle />, title: "Lean mass", meta: "Not available" },
          ]}
        />
      </WideLayout>
    </DesktopPage>
  )
}
