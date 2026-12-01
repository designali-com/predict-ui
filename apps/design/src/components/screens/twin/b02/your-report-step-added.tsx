import { Check } from "lucide-react"

import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import { NumberLine, ReportValue } from "@workspace/ui/predict/app/report"

import { TwinCard, TwinPage } from "./parts"

export const title = "Your report, step added"

// Figma 1211:11731: the 12 Nov report once LDL is added to the visit: LDL at
// 102 on the line past the lab's limit, the step confirmed, and Dr. Mehta's
// note that the report was read.
export default function YourReportStepAdded() {
  return (
    <TwinPage>
      <TwinCard>
        <h1 className="text-[30px] leading-9 font-medium">Your report</h1>
        <p className="text-[15px] leading-[21px] text-subtle">
          Apollo Diagnostics, 12 Nov 2026
          <br />
          24 markers: 22 in your lab’s range, 1 above, 1 waiting.
        </p>
        <h2 className="text-[17px] leading-[1.25] font-medium">LDL</h2>
        <ReportValue value="102" unit="mg/dL" />
        <NumberLine
          aria-label="LDL 102 mg/dL, above your lab’s limit"
          className="w-[296px]"
          range={[0, 69]}
          limits={[{ at: 69, label: "Your lab’s limit" }]}
          points={[{ at: 84, label: "102" }]}
        />
        <p className="text-sm leading-[1.25]">
          LDL is above the limit your lab prints. The other 22 that could be read are in range.
        </p>
        <PredictButton variant="accent" block className="text-base" aria-pressed>
          <Check aria-hidden className="size-4" />
          Added to your visit, Thu 3 Dec
        </PredictButton>
      </TwinCard>
      <TwinCard>
        <div className="flex w-full items-center gap-3">
          <IconTile tone="white">M</IconTile>
          <div className="flex min-w-0 flex-1 flex-col gap-0.5 leading-[1.25]">
            <p className="text-base font-medium">Dr. Mehta, Physician</p>
            <p className="text-[13px] text-subtle">Mehta Health, Reg. no. 000000</p>
          </div>
        </div>
        <p className="text-[13px] leading-[1.25]">
          Read your 12 Nov report on 25 Nov. Ferritin is waiting, its unit is unclear. Next step: Ask Dr. Mehta about
          LDL, Thu 3 Dec. Reminder: Retest Vitamin D in March. This shows it was read. It is not a statement that all
          is well.
        </p>
      </TwinCard>
    </TwinPage>
  )
}
