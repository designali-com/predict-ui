import { AppChip, PredictButton, ReportStat, ReportValue } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { CardTitle, DoctorChip, TwinCard, TwinPage } from "./parts"

export const title = "Severe result (assumed)"

// Figma 1211:10697: the template for a result above the lab's range. The
// marker, its reading and limits, and Dr. Mehta offering to go through it with
// the first free time to book.
export default function SevereResultAssumed() {
  return (
    <Screen>
      <TwinPage>
        <TwinCard className="gap-3">
          <CardTitle>Marker name</CardTitle>
          <ReportValue value="23" unit="unit" size="lg" />
          <AppChip size="sm" className="self-start font-normal">
            Above your lab’s range
          </AppChip>
          <div className="flex w-full gap-2.5">
            <ReportStat label="Lab low" value="Low" valueClassName="text-base font-medium" />
            <ReportStat label="Lab high" value="High" valueClassName="text-base font-medium" />
            <ReportStat label="Last test" value="12 Nov 26" valueClassName="font-medium" />
          </div>
        </TwinCard>
        <TwinCard className="gap-3">
          <DoctorChip />
          <p className="text-sm leading-[1.25] text-foreground">
            Can go through this result with you. First free time: day, time.
          </p>
          <PredictButton block>Book this time with Dr. Mehta</PredictButton>
          <PredictButton variant="accent" block className="text-base">
            See other times
          </PredictButton>
        </TwinCard>
      </TwinPage>
    </Screen>
  )
}
