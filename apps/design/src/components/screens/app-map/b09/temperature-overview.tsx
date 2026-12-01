import { Thermometer } from "lucide-react"

import { GoodToKnow, MeasureList } from "../b01/parts"
import { FlowPage } from "../b04/parts"

export const title = "Temperature overview"

// Figma 915:3337: Temperature, last night and today: wrist deviation +0.1 C,
// skin deviation +0.2 C, body temperature 36.7 C, and a Good to know note.
// (The frame is dimmed in the app map, marking a gap; it is built at full strength.)

export default function TemperatureOverview() {
  return (
    <FlowPage title="Temperature" lead="Last night and today">
      <MeasureList
        rows={[
          { icon: <Thermometer />, title: "Wrist deviation", meta: "+0.1 C" },
          { icon: <Thermometer />, title: "Skin deviation", meta: "+0.2 C" },
          { icon: <Thermometer />, title: "Body temperature", meta: "36.7 C" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </FlowPage>
  )
}
