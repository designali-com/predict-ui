import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"
import { StatusChip } from "@workspace/ui/predict/app/clinician"
import { ScoreRing } from "@workspace/ui/predict/health/daily-score-card"

import { DesktopPage, GoodToKnow, SplitLayout } from "./parts"

export const title = "Twin / Blood score"

// Figma 903:11333: Twin blood score on desktop. A 240px ring with 82 out of 100 and a "Good" chip, and a "Good to know" note.
export default function TwinBloodScore() {
  return (
    <DesktopPage>
      <SplitLayout
        title="Blood score"
        lead="From your latest report."
        side={<GoodToKnow>Based on 24 markers.</GoodToKnow>}
      >
        <SurfaceCard tone="lavender" padding="lg" className="w-full items-center gap-3">
          <ScoreRing
            value={82}
            size={240}
            label={<span className="text-[58px] leading-none font-medium tracking-normal">82</span>}
            caption={<span className="mt-2 block text-sm text-subtle">out of 100</span>}
            className="[&_circle:last-child]:stroke-brand dark:[&_circle:last-child]:stroke-primary"
          />
          <StatusChip className="text-[#268c59] dark:text-emerald-400">Good</StatusChip>
        </SurfaceCard>
      </SplitLayout>
    </DesktopPage>
  )
}
