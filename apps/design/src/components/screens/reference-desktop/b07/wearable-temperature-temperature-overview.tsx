import { Thermometer } from "lucide-react"

import { DesktopPage, GoodToKnow, RowsCard } from "../b01/parts"

export const title = "Wearable: Temperature / Temperature overview"

const icon = <Thermometer className="size-5 text-brand dark:text-primary" />

// Figma 903:18803: desktop temperature overview, wrist, skin and body temperature rows, and a Good to know card.
export default function WearableTemperatureTemperatureOverview() {
  return (
    <DesktopPage title="Temperature" lead="Last night and today" aside={<GoodToKnow />}>
      <RowsCard
        rows={[
          { icon, title: "Wrist deviation", meta: "+0.1 C" },
          { icon, title: "Skin deviation", meta: "+0.2 C" },
          { icon, title: "Body temperature", meta: "36.7 C" },
        ]}
      />
    </DesktopPage>
  )
}
