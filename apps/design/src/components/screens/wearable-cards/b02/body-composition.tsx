import { CardBodySplit } from "@workspace/ui/predict/health/card-body-split"
import { CardMethodsApart } from "@workspace/ui/predict/health/card-methods-apart"

import { MetricPage, PageActions } from "./parts"

export const title = "Body composition"

// Figma 1038:2821: body fat by three methods kept apart (clinic analyser,
// home scale, DXA), then weight split into fat and fat-free, and Ask AI.
export default function BodyCompositionScreen() {
  return (
    <MetricPage title="Body composition">
      <CardMethodsApart state="three-methods" className="max-w-none" />
      <CardBodySplit state="clinic-analyser" className="max-w-none" />
      <PageActions />
    </MetricPage>
  )
}
