import { CardSpotChecks } from "@workspace/ui/predict/health/card-spot-checks"
import { NightsCard } from "@workspace/ui/predict/health/nights-card"

import { MetricExamplePage, cardWidth } from "./parts"

export const title = "Blood oxygen"

// Figma 1038:2098: Blood oxygen on Week. The overnight estimate on a 90 to 100
// scale with no usual (Monday not recorded), then a spot check on its own
// scale, never joined to the overnight average.

export default function BloodOxygen() {
  return (
    <MetricExamplePage title="Blood oxygen">
      <NightsCard state="no-usual" className={cardWidth} />
      <CardSpotChecks
        state="single-checks"
        sentence="97 % in a spot check. Not joined to the overnight average."
        className="w-full shrink-0"
      />
    </MetricExamplePage>
  )
}
