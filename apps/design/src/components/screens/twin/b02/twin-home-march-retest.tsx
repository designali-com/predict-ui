import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { AgeSummary, TwinCard, TwinClock, TwinHomePage, YourSystemsCard } from "./parts"

export const title = "Twin home, March retest"

// Figma 1215:46781: the Twin home with Twin Age 42 on the clock, the ageing
// pace, the Vitamin D retest due in March (book or be reminded), and Your
// systems running under the dock.
export default function TwinHomeMarchRetest() {
  return (
    <TwinHomePage height={1232}>
      <TwinClock label="Twin Age 42">
        <p className="absolute top-[180px] left-1/2 -translate-x-1/2 text-[32px] leading-none tabular-nums">42</p>
        <p className="absolute top-[214px] left-1/2 -translate-x-1/2 text-xs whitespace-nowrap">Twin Age</p>
      </TwinClock>
      <AgeSummary top={441} />
      <TwinCard className="absolute top-[549px] left-7">
        <h2 className="text-[21px] leading-[1.25]">Retest Vitamin D in March</h2>
        <p className="w-[291px] text-sm leading-[1.25] text-subtle">
          Last test 12 Nov 2026. A reminder only, you choose when.
        </p>
        <div className="flex w-full gap-2.5">
          <PredictButton className="flex-1">Book a test</PredictButton>
          <PredictButton variant="accent" className="flex-1 text-base">
            Remind me
          </PredictButton>
        </div>
      </TwinCard>
      <YourSystemsCard top={752} />
    </TwinHomePage>
  )
}
