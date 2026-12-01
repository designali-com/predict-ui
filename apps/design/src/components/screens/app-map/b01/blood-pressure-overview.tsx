import { Heart, Plus } from "lucide-react"

import { GoodToKnow, MeasureList, MeasuresPage } from "./parts"

export const title = "Blood pressure overview"

// Figma 915:5816: Blood pressure, latest readings. Systolic and diastolic at
// 120 / 80, Add reading, and a Good to know note.
export default function BloodPressureOverview() {
  return (
    <MeasuresPage title="Blood pressure" lead="Latest readings">
      <MeasureList
        rows={[
          { icon: <Heart />, title: "Systolic and diastolic", meta: "120 / 80" },
          { icon: <Plus />, title: "Add reading" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </MeasuresPage>
  )
}
