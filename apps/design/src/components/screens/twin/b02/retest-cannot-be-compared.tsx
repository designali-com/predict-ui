import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import { ReportStat } from "@workspace/ui/predict/app/report"

import { CardLabel, TwinCard, TwinPage } from "./parts"

export const title = "Retest, cannot be compared"

// Figma 1211:11876: Vitamin D then and now from the same lab, method and unit,
// the change between the two tests, what was logged in between, and the next
// step to retest in March.
export default function RetestCannotBeCompared() {
  return (
    <TwinPage statusBar={false}>
      <TwinCard>
        <h1 className="text-[30px] leading-9 font-medium">Vitamin D</h1>
        <p className="text-[15px] leading-[1.25] text-subtle">Same lab, same method, same unit</p>
        <div className="flex w-full gap-2.5">
          <ReportStat
            size="lg"
            label="Then, Jun 2026"
            value="31"
            unit="ng/mL"
            note="In your lab’s range, 30 to 100"
            className="bg-lavender"
          />
          <ReportStat
            size="lg"
            label="Now, Nov 2026"
            value="18"
            unit="ng/mL"
            note="Below your lab’s range, 30 to 100"
            className="bg-lavender"
          />
        </div>
        <p className="text-[17px] leading-[1.25] font-medium">Down 13 ng/mL between two tests</p>
      </TwinCard>
      <TwinCard>
        <CardLabel>What you logged in between</CardLabel>
        <p className="text-sm leading-5">Vitamin D, prescribed.</p>
      </TwinCard>
      <TwinCard>
        <CardLabel>Next step</CardLabel>
        <p className="text-sm leading-5">
          Worth testing again. One value below range is a reason to check, not a finding.
        </p>
        <PredictButton block>Remind me to retest in March</PredictButton>
      </TwinCard>
    </TwinPage>
  )
}
