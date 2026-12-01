import { DueNowTile, PlanList, PlansCard, PlansHeader, PlansScene } from "./parts"

export const title = "1 Plans home, from See all"

// Figma 1278:55483: Plans opened from See all, lunch due now with a one-tap log, then every plan with what is next.
export default function PlansHomeFromSeeAll() {
  return (
    <PlansScene>
      <PlansCard>
        <PlansHeader />
        <DueNowTile />
        <PlanList />
      </PlansCard>
    </PlansScene>
  )
}
