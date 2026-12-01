import { PlanTileButton, PlanTileText, PlanTileTitle } from "@workspace/ui/predict/app/plans"

import { HomePage, RisingSheet, TrialCard } from "./parts"

export const title = "Pause or stop"

// Figma 1278:59905: the running trial with the "Magnesium trial" sheet risen
// over it: Pause (day 12 is kept) or Stop the trial (too early for a result).

export default function PauseOrStop() {
  return (
    <HomePage>
      <TrialCard
        title="Trial in progress"
        description="Magnesium, day 12 of 28."
        day={12}
        of={28}
        status="Not marked today"
        primary="Mark taken today"
        secondary="Pause or stop"
        width={296}
      />
      <RisingSheet top={567} title="Magnesium trial">
        <PlanTileButton padding="lg" className="gap-1">
          <PlanTileTitle>Pause</PlanTileTitle>
          <PlanTileText>Day 12 is kept. Paused days are not counted.</PlanTileText>
        </PlanTileButton>
        <PlanTileButton padding="lg" className="gap-1">
          <PlanTileTitle>Stop the trial</PlanTileTitle>
          <PlanTileText>Too early for a result. Your days stay.</PlanTileText>
        </PlanTileButton>
      </RisingSheet>
    </HomePage>
  )
}
