import { Activity, ArrowUpRight, Check, ChevronRight, Heart, Utensils, type LucideIcon } from "lucide-react"

import { Screen } from "../../screen"
import { DaySheet, DayTint, FoodInput, LogPod, PodAction, PodHeader, QuickLogDock, TodayHero } from "./parts"

export const title = "Edit a log from a past day"

const logs: { icon: LucideIcon; title: string; detail: string }[] = [
  { icon: Utensils, title: "Lunch", detail: "Dal, rice, curd. About 24 g protein" },
  { icon: Heart, title: "Mood", detail: "Okay" },
  { icon: Activity, title: "Exercise", detail: "Strength, 45 min, medium effort" },
]

// Figma 1096:8223: Tuesday 24 November picked on the ring, its lunch opened in the pod to edit.
export default function EditALogFromAPastDay() {
  return (
    <Screen>
      <TodayHero body={false} largeDay />
      <DaySheet date="Tuesday, 24 November" height={486}>
        <DayTint
          title="Magnesium trial, day 11 of 28"
          detail="Taken"
          lead={
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-background text-brand dark:text-primary">
              <Check className="size-5" strokeWidth={1.8} aria-hidden="true" />
            </span>
          }
        />
        <DayTint
          title="8 h 20 m asleep"
          detail="Your usual. Apple Watch"
          trail={<ArrowUpRight className="size-5 text-brand dark:text-primary" strokeWidth={1.6} aria-hidden="true" />}
        />
        <p className="text-center text-[13px] leading-[1.25] text-muted-foreground">Logged</p>
        {logs.map(({ icon: Icon, title, detail }) => (
          <button
            key={title}
            type="button"
            className="flex w-full items-center gap-3 rounded-2xl px-2.5 py-1 text-left outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-lavender text-brand dark:text-primary">
              <Icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col leading-[1.25]">
              <span className="text-[15px] font-medium">{title}</span>
              <span className="truncate text-[13px] text-muted-foreground">{detail}</span>
            </span>
            <ChevronRight className="size-4 text-muted-foreground" aria-hidden="true" />
          </button>
        ))}
        <DayTint
          title="Daily score, 100 out of 100"
          detail="5 of 5 in your usual range. A wellness score, not a diagnosis."
        />
      </DaySheet>
      <LogPod tone="light" aria-label="Edit lunch" className="bottom-[94px] p-[30px]">
        <PodHeader icon={Utensils} title="Lunch" />
        <p className="self-center text-[15px] leading-[1.25] font-medium">Tuesday, 24 November</p>
        <FoodInput defaultValue="Dal, rice, curd" />
        <p className="self-center text-[13px] leading-[1.25] font-medium">About 24 g protein</p>
        <PodAction>Save changes</PodAction>
      </LogPod>
      <QuickLogDock />
    </Screen>
  )
}
