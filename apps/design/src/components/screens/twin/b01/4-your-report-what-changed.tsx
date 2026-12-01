import { NumberLine, PredictButton, ReportValue } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { CardTitle, DoctorChip, TwinCard, TwinPage } from "./parts"

export const title = "4 Your report: what changed"

// Figma 1211:9827: the saved report. 24 markers with LDL above the lab's limit
// on a number line and a next step with Dr. Mehta; under it, the doctor's note
// that the report was read (not a statement that all is well).
export default function YourReportWhatChanged() {
  return (
    <Screen>
      <TwinPage>
        <TwinCard>
          <CardTitle>Your report</CardTitle>
          <p className="text-[15px] leading-[21px] text-subtle">
            Apollo Diagnostics, 12 Nov 2026
            <br />
            24 markers: 22 in your lab’s range, 1 above, 1 waiting.
          </p>
          <p className="text-[17px] leading-[1.25] font-medium text-foreground">LDL</p>
          <ReportValue value="102" unit="mg/dL" />
          <NumberLine
            aria-label="LDL 102 mg/dL, above your lab’s limit"
            range={[0, 69]}
            limits={[{ at: 69, label: "Your lab’s limit" }]}
            points={[{ at: 86, label: "102" }]}
            className="w-[289px]"
          />
          <p className="text-sm leading-[1.25] text-foreground">
            LDL is above the limit your lab prints. The other 22 that could be read are in range.
          </p>
          <PredictButton block>Ask Dr. Mehta about LDL, Thu 3 Dec</PredictButton>
        </TwinCard>
        <TwinCard>
          <DoctorChip />
          <p className="text-[13px] leading-[1.25] text-foreground">
            Read your 12 Nov report on 25 Nov. Ferritin is waiting, its unit is unclear. Next step: Ask Dr. Mehta
            about LDL, Thu 3 Dec. Reminder: Retest Vitamin D in March. This shows it was read. It is not a statement
            that all is well.
          </p>
        </TwinCard>
      </TwinPage>
    </Screen>
  )
}
