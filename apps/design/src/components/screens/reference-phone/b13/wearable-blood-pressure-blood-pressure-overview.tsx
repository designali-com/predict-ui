import { HeartIcon, PlusIcon } from "lucide-react"

import { OverviewPage } from "./parts"

export const title = "Wearable: Blood pressure / Blood pressure overview"

// Figma 903:8008: Blood pressure, latest readings. Systolic and diastolic at
// 120 / 80, Add reading, and a Good to know note.
export default function WearableBloodPressureBloodPressureOverview() {
  return (
    <OverviewPage
      title="Blood pressure"
      lead="Latest readings"
      rows={[
        { icon: <HeartIcon />, title: "Systolic and diastolic", meta: "120 / 80" },
        { icon: <PlusIcon />, title: "Add reading" },
      ]}
    />
  )
}
