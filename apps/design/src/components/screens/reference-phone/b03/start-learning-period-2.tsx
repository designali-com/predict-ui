import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { SourceRow, StartCard, StartPage } from "./parts"

export const title = "Start / Learning period"

// Figma 903:331: Where your data comes from: the connected sources, most
// recent first (Apple Watch, Lab report, Home scale, Google Watch) and
// "Add a source".
const SOURCES = [
  { name: "Apple Watch", sends: "Sleep, HRV, heart rate" },
  { name: "Lab report", sends: "Blood markers" },
  { name: "Home scale", sends: "Weight, body fat" },
  { name: "Google Watch", sends: "heart rate" },
]

export default function StartLearningPeriod2() {
  return (
    <StartPage title="Where your data comes from" lead="Connected sources, most recent first." titleWidth={300}>
      <StartCard aria-label="Connected sources" className="top-[315px]">
        <ul className="flex w-full flex-col gap-6">
          {SOURCES.map((source) => (
            <SourceRow key={source.name} {...source} />
          ))}
        </ul>
      </StartCard>
      <PredictButton className="absolute top-[579px] left-1/2 w-[290px] -translate-x-1/2">Add a source</PredictButton>
    </StartPage>
  )
}
