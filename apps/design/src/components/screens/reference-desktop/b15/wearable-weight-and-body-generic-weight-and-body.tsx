import { Gauge } from "lucide-react"

import { DesktopPage, GoodToKnow, RowsCard } from "./parts"

export const title = "Wearable: Weight and body (generic) / Weight and body history (read-only)"

const ICON = "size-5 text-brand dark:text-primary"

// Figma 903:20740: weight and body history, read only, on desktop: weight 72.4 kg and body fat 21 %.
export default function WearableWeightAndBodyGenericWeightAndBody() {
  return (
    <DesktopPage title="Weight and body" lead="History, read only" aside={<GoodToKnow />}>
      <RowsCard
        rows={[
          { icon: <Gauge className={ICON} />, title: "Weight", meta: "72.4 kg" },
          { icon: <Gauge className={ICON} />, title: "Body fat", meta: "21 %" },
        ]}
      />
    </DesktopPage>
  )
}
