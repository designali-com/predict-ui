import { AppleIcon, PredictButton, SurfaceCard } from "@workspace/ui/predict/app"

import { At, StartHeading, StartPage } from "./parts"

export const title = "Start / Learning period"

// Figma 915:2732: the learning period: the connected sources, most recent first, with what each sends, and "Add a source".

const sources = [
  { name: "Apple Watch", sends: "Sleep, HRV, heart rate" },
  { name: "Lab report", sends: "Blood markers" },
  { name: "Home scale", sends: "Weight, body fat" },
  { name: "Google Watch", sends: "heart rate" },
]

export default function StartLearningPeriod() {
  return (
    <StartPage>
      <StartHeading
        title="Where your data comes from"
        lead="Connected sources, most recent first."
        titleTop={112}
        leadTop={215}
        titleWidth={300}
      />
      <At top={315}>
        <SurfaceCard padding="none" className="w-[381px] p-[30px]">
          <ul className="flex flex-col gap-6">
            {sources.map((source) => (
              <li key={source.name} className="flex h-7 items-center justify-between gap-3">
                <span className="flex items-center gap-1.5 text-base leading-5 text-foreground">
                  <AppleIcon className="size-[15px]" />
                  {source.name}
                </span>
                <span className="text-[15px] text-subtle">{source.sends}</span>
              </li>
            ))}
          </ul>
        </SurfaceCard>
      </At>
      <At top={579} className="w-[290px]">
        <PredictButton block>Add a source</PredictButton>
      </At>
      <At top={724}>
        <p className="w-[190px] text-center text-sm leading-5 text-white">
          Your score starts once we know what is normal for you.
        </p>
      </At>
    </StartPage>
  )
}
