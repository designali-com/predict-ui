import { WatchIcon } from "lucide-react"

import { Actions, DesktopPage, GoodToKnow, PLACEHOLDER, RowsCard, WideLayout } from "./parts"

export const title = "White: First run / Wearable"

// Figma 903:17438: optional wearable step of the first run. Apple Watch and Garmin rows, "Skip", and a Good to know note.
export default function WhiteFirstRunWearable() {
  return (
    <DesktopPage>
      <WideLayout title="Wearable" lead="Optional." side={<GoodToKnow>{PLACEHOLDER}</GoodToKnow>}>
        <RowsCard
          rows={[
            { icon: <WatchIcon />, title: "Apple Watch" },
            { icon: <WatchIcon />, title: "Garmin" },
          ]}
        />
        <Actions primary="Skip" />
      </WideLayout>
    </DesktopPage>
  )
}
