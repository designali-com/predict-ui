import { PredictButton, StageTrack } from "@workspace/ui/predict/app"

import { APP_ASSETS } from "../../assets"
import { DayCardText, DayCardTitle, FirstDayToday } from "./parts"

export const title = "5 First day on Today"

// Figma 931:1135: Today on the first day: the body with estimated ages, and a glass card saying the sample is at the lab, with its stages and when the report is expected.
export default function FirstDayOnToday() {
  return (
    <FirstDayToday name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} pillsTop={332} cardTop={446}>
      <DayCardTitle>Your sample is at the lab</DayCardTitle>
      <DayCardText>Apollo Diagnostics. Collected Tue 10 Nov.</DayCardText>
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
        className="w-full rounded-sm text-center text-sm leading-[1.25] underline underline-offset-2 opacity-92 outline-none focus-visible:ring-2 focus-visible:ring-white/50"
      >
        Not my test
      </button>
    </FirstDayToday>
  )
}
