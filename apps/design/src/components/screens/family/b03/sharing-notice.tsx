import { FamilyCard, FamilyCardText, FamilyCardTitle, FamilyScreen, FamilyTopBar } from "../b01/parts"

export const title = "Sharing notice"

const SWITCHES = [
  { title: "Mood", text: "How you said you feel." },
  { title: "Steps and activity", text: "Steps, workouts, movement." },
  { title: "Sleep", text: "How long and how well you slept." },
  { title: "Heart and vitals", text: "Heart rate, blood pressure, weight and similar readings." },
  { title: "Visits", text: "Upcoming and past appointments." },
  { title: "Medicines", text: "Doses, schedule, and doses marked taken or skipped." },
  { title: "Scores", text: "Your Daily score and Blood score." },
  { title: "Blood results", text: "Lab results, only after you have seen them." },
]

// Figma 1248:56223: what each sharing switch shares, Mood to Blood results,
// and the notice: Rohan can look, not change, every look is recorded, and
// sharing ends after a year.
export default function SharingNotice() {
  return (
    <FamilyScreen>
      <FamilyTopBar />
      <FamilyCard className="top-[149px] gap-3">
        <FamilyCardTitle>What each switch shares</FamilyCardTitle>
        <dl className="flex flex-col gap-3 text-[15px] leading-[1.3]">
          {SWITCHES.map((item) => (
            <div key={item.title}>
              <dt className="font-medium text-foreground">{item.title}</dt>
              <dd className="text-subtle">{item.text}</dd>
            </div>
          ))}
        </dl>
      </FamilyCard>
      <FamilyCard className="top-[679px]">
        <FamilyCardText>
          Rohan can look, not change. Every look is recorded, and you can see it. Your chat with Predict AI is never
          shared. Stop any time. Rohan is not told. Sharing ends after a year unless you agree again.
        </FamilyCardText>
      </FamilyCard>
    </FamilyScreen>
  )
}
