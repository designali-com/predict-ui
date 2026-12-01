import { Gauge } from "lucide-react"

import { GoodToKnow, MeasureList } from "../b01/parts"
import { FlowPage } from "../b04/parts"

export const title = "Clinic analyser overview"

// Figma 915:7574: Clinic analyser, from your clinic visit: body fat 21 %,
// fat mass 15.2 kg, skeletal muscle 31 kg, phase angle 6.4 deg, and a Good to know note.

export default function ClinicAnalyserOverview() {
  return (
    <FlowPage title="Clinic analyser" lead="From your clinic visit">
      <MeasureList
        rows={[
          { icon: <Gauge />, title: "Body fat", meta: "21 %" },
          { icon: <Gauge />, title: "Fat mass", meta: "15.2 kg" },
          { icon: <Gauge />, title: "Skeletal muscle", meta: "31 kg" },
          { icon: <Gauge />, title: "Phase angle", meta: "6.4 deg" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </FlowPage>
  )
}
