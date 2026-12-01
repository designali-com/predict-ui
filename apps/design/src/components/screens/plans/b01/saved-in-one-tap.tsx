import { DueNowTile, PlanList, PlansCard, PlansHeader, PlansScene, SavedToast } from "./parts"

export const title = "Saved in one tap"

// Figma 1278:56163: Plans home right after "Log my usual lunch", the saved toast over the plan list.
export default function SavedInOneTap() {
  return (
    <PlansScene>
      <PlansCard>
        <PlansHeader />
        <DueNowTile />
        <PlanList />
      </PlansCard>
      <SavedToast />
    </PlansScene>
  )
}
