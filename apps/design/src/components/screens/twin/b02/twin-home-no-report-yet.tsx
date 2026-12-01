import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { TwinClock, TwinHomePage } from "./parts"

export const title = "Twin home, no report yet"

// Figma 956:2422: the Twin home before any blood report: a pale clock with no
// hands, what adds the Twin Age, and Add a report or Book a test.
export default function TwinHomeNoReportYet() {
  return (
    <TwinHomePage>
      <TwinClock empty label="No Twin Age yet">
        <p className="absolute top-[130px] left-1/2 -translate-x-1/2 text-lg leading-[1.2] whitespace-nowrap">
          No report yet
        </p>
      </TwinClock>
      <p className="absolute top-[424px] left-1/2 -translate-x-1/2 text-center text-xl leading-[1.2] whitespace-nowrap">
        Add a blood report to
        <br />
        see your Twin Age
      </p>
      <p className="absolute top-[482px] left-1/2 w-[370px] -translate-x-1/2 text-center text-sm leading-[1.25] text-subtle">
        A model estimate of biological age, not a measurement.
      </p>
      <div className="absolute top-[548px] left-[62px] flex w-[278px] flex-col gap-3">
        <PredictButton block>Add a report</PredictButton>
        <PredictButton variant="accent" block className="text-base">
          Book a test
        </PredictButton>
      </div>
    </TwinHomePage>
  )
}
