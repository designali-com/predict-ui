import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import { StageTrack } from "@workspace/ui/predict/app/indicators"
import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { TodayPage } from "./parts"

export const title = "Report at the lab"

// Figma 1111:12788: first day on Today while the blood sample is at the lab: where it
// is (Collected, At the lab, Report), when the report is expected, and what to do meanwhile.

export default function ReportAtTheLab() {
  return (
    <TodayPage
      bodyTop={240}
      today="soft"
      chips={{ muscle: [230, 332], twin: [26, 392] }}
      briefTop={null}
      bottom="glow"
    >
      <SurfaceCard
        tone="dark"
        radius="md"
        padding="none"
        className="absolute top-[446px] left-[48px] w-[307px] items-center gap-3 p-[30px]"
      >
        <h2 className="w-full text-lg leading-[1.25] font-medium">Your sample is at the lab</h2>
        <p className="w-full text-sm leading-[1.25] opacity-92">Apollo Diagnostics. Collected Tue 10 Nov.</p>
        <StageTrack stages={["Collected", "At the lab", "Report"]} current={1} />
        <p className="w-full text-base leading-[1.25] font-medium">Expected by Thu 12 Nov</p>
        <PredictButton variant="accent" size="md" className="w-[247px]">
          Tell me when it’s ready
        </PredictButton>
        <PredictButton variant="on-dark" size="md" className="w-[247px]">
          Add an older report
        </PredictButton>
        <button
          type="button"
          className="w-full text-center text-sm leading-[1.25] underline opacity-92 outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          Not my test
        </button>
      </SurfaceCard>
    </TodayPage>
  )
}
