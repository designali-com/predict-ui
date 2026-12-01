import { Droplet, Gauge } from "lucide-react"

import { DesktopPage, GoodToKnow, RowsCard } from "./parts"

export const title = "Wearable: Home scale / Home scale overview"

const ICON = "size-5 text-brand dark:text-primary"

// Figma 903:20806: the home scale's latest readings on desktop: body fat 21 %, fat-free mass 57 kg, body water 55 %.
export default function WearableHomeScaleHomeScaleOverview() {
  return (
    <DesktopPage title="Home scale" lead="Latest readings" aside={<GoodToKnow />}>
      <RowsCard
        rows={[
          { icon: <Gauge className={ICON} />, title: "Body fat", meta: "21 %" },
          { icon: <Gauge className={ICON} />, title: "Fat-free mass", meta: "57 kg" },
          { icon: <Droplet className={ICON} />, title: "Body water", meta: "55 %" },
        ]}
      />
    </DesktopPage>
  )
}
