"use client"

import {
  PlanCalendarIcon,
  PlanCutleryIcon,
  PlanHeader,
  PlanMoreButton,
  PlanPersonIcon,
  PlanPillIcon,
  PlanPulseIcon,
  PlanShieldIcon,
  PlanSparkIcon,
} from "@workspace/ui/predict/app/plans"

const icons = [
  { label: "Person", Icon: PlanPersonIcon },
  { label: "Calendar", Icon: PlanCalendarIcon },
  { label: "Food", Icon: PlanCutleryIcon },
  { label: "Exercise", Icon: PlanPulseIcon },
  { label: "Medicine", Icon: PlanPillIcon },
  { label: "Trial", Icon: PlanSparkIcon },
  { label: "Modes", Icon: PlanShieldIcon },
]

export function PlansIcons() {
  return (
    <div className="flex w-[370px] max-w-full flex-col gap-4 font-app text-foreground">
      <PlanHeader title="Plans" description="4 plans, 2 due today" action={<PlanMoreButton />} />
      <ul className="grid grid-cols-4 gap-2">
        {icons.map(({ label, Icon }) => (
          <li key={label} className="flex flex-col items-center gap-1.5 rounded-[20px] bg-lavender py-3 text-brand dark:text-primary">
            <Icon />
            <span className="text-xs text-foreground">{label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
