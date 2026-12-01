import { MetricHeadline, UsualRangeChart } from "@workspace/ui/predict/app/metric-charts"

import { CardTitle, DoctorCard, DoctorScene } from "./parts"

export const title = "8 Metric page"

const days = [
  { label: "T", value: 60 },
  { label: "F", value: 57 },
  { label: "S", value: 61.8 },
  { label: "S", value: 59 },
  { label: "M", value: 57 },
  { label: "T", value: 58 },
]

const sources = [
  { title: "Apple Watch, used", text: "58 bpm last night, the only one worn. 21 of the last 28 nights." },
  { title: "Garmin Forerunner", text: "Not worn last night." },
  {
    title: "Mon 23 Nov, both worn",
    text: "Garmin Forerunner, used. 61 bpm. Apple Watch. 58 bpm. They agree: 3 bpm apart. Garmin, because it is worn through the night more reliably. No usual yet on their Garmin.",
  },
]

// Figma 1270:7840: Rohan's resting heart rate: 58 bpm last night inside his usual 55 to 62, the week against that range, and which device each night came from.
export default function MetricPage() {
  return (
    <DoctorScene header="back" top={138}>
      <DoctorCard>
        <CardTitle title="Resting heart rate" />
        <MetricHeadline value={58} unit="bpm" when="Last night" />
        <p className="text-base leading-[1.25] text-foreground">58 bpm is inside their usual range so far, 55 to 62.</p>
        <div className="h-[146px] w-full">
          <UsualRangeChart
            low={55}
            high={62}
            days={days}
            caption="Their usual so far"
            className="origin-top-left scale-[0.876]"
          />
        </div>
      </DoctorCard>
      <DoctorCard className="gap-5">
        {sources.map((source) => (
          <div key={source.title} className="flex flex-col gap-1.5 leading-[1.25]">
            <h2 className="text-[15px] font-medium text-brand dark:text-primary">{source.title}</h2>
            <p className="text-sm text-foreground">{source.text}</p>
          </div>
        ))}
      </DoctorCard>
    </DoctorScene>
  )
}
