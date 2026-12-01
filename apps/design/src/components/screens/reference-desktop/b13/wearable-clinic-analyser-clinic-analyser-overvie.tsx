import { Gauge } from "lucide-react"

import { DesktopPage, GoodToKnow, RowsCard, rowIcon } from "./parts"

export const title = "Wearable: Clinic analyser / Clinic analyser overview"

const icon = rowIcon(Gauge)

// Figma 903:21076: desktop clinic analyser overview, body fat, fat mass, skeletal muscle and phase angle rows, and a Good to know card.
export default function WearableClinicAnalyserClinicAnalyserOverview() {
  return (
    <DesktopPage title="Clinic analyser" lead="From your clinic visit" aside={<GoodToKnow />}>
      <RowsCard
        rows={[
          { icon, title: "Body fat", meta: "21 %" },
          { icon, title: "Fat mass", meta: "15.2 kg" },
          { icon, title: "Skeletal muscle", meta: "31 kg" },
          { icon, title: "Phase angle", meta: "6.4 deg" },
        ]}
      />
    </DesktopPage>
  )
}
