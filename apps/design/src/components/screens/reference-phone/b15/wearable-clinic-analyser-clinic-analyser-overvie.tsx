import { GaugeIcon } from "lucide-react"

import { GoodToKnow, MeasureList, WhitePage } from "./parts"

export const title = "Wearable: Clinic analyser / Clinic analyser overview"

// Figma 903:8516: the clinic analyser readings from your clinic visit. Body
// fat 21 %, fat mass 15.2 kg, skeletal muscle 31 kg, phase angle 6.4 deg, and
// "Good to know".

export default function WearableClinicAnalyserOverview() {
  return (
    <WhitePage title="Clinic analyser" lead="From your clinic visit">
      <MeasureList
        rows={[
          { icon: <GaugeIcon />, title: "Body fat", meta: "21 %" },
          { icon: <GaugeIcon />, title: "Fat mass", meta: "15.2 kg" },
          { icon: <GaugeIcon />, title: "Skeletal muscle", meta: "31 kg" },
          { icon: <GaugeIcon />, title: "Phase angle", meta: "6.4 deg" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
