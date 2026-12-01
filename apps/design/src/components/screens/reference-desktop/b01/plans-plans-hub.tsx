import {
  PlanCutleryIcon,
  PlanPillIcon,
  PlanShieldIcon,
  PlanSparkIcon,
} from "@workspace/ui/predict/app/plans"

import { DesktopPage, GoodToKnow, RowsCard } from "./parts"

export const title = "Plans / Plans hub"

// Figma 903:11774: desktop Plans hub, the four active plans (Nutrition, GLP-1, Supplement trial, Modes), dock on Add.
export default function PlansPlansHub() {
  return (
    <DesktopPage title="Plans" lead="Your active plans" dock="add" aside={<GoodToKnow />}>
      <RowsCard
        rows={[
          { icon: <PlanCutleryIcon />, title: "Nutrition", meta: "Day 4" },
          { icon: <PlanPillIcon />, title: "GLP-1 support", meta: "Week 2" },
          { icon: <PlanSparkIcon />, title: "Supplement trial", meta: "Running" },
          { icon: <PlanShieldIcon />, title: "Modes", meta: "Recovery" },
        ]}
      />
    </DesktopPage>
  )
}
