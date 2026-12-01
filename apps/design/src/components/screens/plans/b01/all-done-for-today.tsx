import { AllDoneTile, PlanList, PlansCard, PlansHeader, PlansScene } from "./parts"

export const title = "All done for today"

// Figma 1278:56294: Plans home once everything due is logged, "All done for today" with breakfast next.
export default function AllDoneForToday() {
  return (
    <PlansScene>
      <PlansCard>
        <PlansHeader />
        <AllDoneTile />
        <PlanList />
      </PlansCard>
    </PlansScene>
  )
}
