import { AppChip, NumberLine, PredictButton, ReportStat, ReportValue } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { CardTitle, NoteCard, TwinCard, TwinPage } from "./parts"

export const title = "5 Marker"

// Figma 1211:9959: one marker, Vitamin D 31 ng/mL. In the lab's range near the
// low limit, 18 in Jun and 31 in Nov on the number line, the lab's limits, and
// what moves it with Compare and a retest reminder.
export default function Marker() {
  return (
    <Screen>
      <TwinPage>
        <TwinCard>
          <CardTitle>Vitamin D</CardTitle>
          <ReportValue value="31" unit="ng/mL" size="lg" />
          <AppChip size="sm" className="self-start font-normal">
            In your lab’s range, near the low limit
          </AppChip>
          <NumberLine
            aria-label="Vitamin D: 18 in June, 31 in November. Lab range 30 to 100."
            range={[33, 87]}
            limits={[
              { at: 33, label: "30" },
              { at: 87, label: "100" },
            ]}
            points={[
              { at: 20, label: "18 in Jun", align: "end" },
              { at: 34, label: "31 in Nov", align: "start" },
            ]}
            className="h-[78px]"
          />
          <p className="text-sm leading-[1.25] text-subtle">The range your lab prints. Not a target.</p>
          <div className="flex w-full gap-2.5">
            <ReportStat label="Lab low" value="30" valueClassName="text-base font-medium" />
            <ReportStat label="Lab high" value="100" valueClassName="text-base font-medium" />
            <ReportStat label="Last test" value="12 Nov 26" valueClassName="font-medium" />
          </div>
        </TwinCard>
        <NoteCard
          title="What moves it"
          text="Sunlight, supplements, and which lab ran it. Do not start or stop anything because of one number. Ask first."
        >
          <PredictButton block>Compare with Jun 2026</PredictButton>
          <PredictButton variant="accent" block className="text-base">
            Remind me to retest in March
          </PredictButton>
        </NoteCard>
      </TwinPage>
    </Screen>
  )
}
