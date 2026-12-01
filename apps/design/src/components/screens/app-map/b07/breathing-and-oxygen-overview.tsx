import { Droplet } from "lucide-react"

import { GoodToKnow, MeasureList, PlainPage } from "./parts"

export const title = "Breathing and oxygen overview"

// Figma 915:2888: Breathing and oxygen, last night and today. Respiratory rate
// 14 /min, overnight SpO2 96 % and spot SpO2 97 %, with a Good to know note.
export default function BreathingAndOxygenOverview() {
  return (
    <PlainPage title="Breathing and oxygen" lead="Last night and today" back>
      <MeasureList
        rows={[
          { icon: <Droplet />, title: "Respiratory rate", meta: "14 /min" },
          { icon: <Droplet />, title: "Overnight SpO2", meta: "96 %" },
          { icon: <Droplet />, title: "Spot SpO2", meta: "97 %" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </PlainPage>
  )
}
