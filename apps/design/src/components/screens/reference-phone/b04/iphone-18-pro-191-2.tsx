import { StatusChip } from "@workspace/ui/predict/app/clinician"

import { CardStack, GlowCard, PhonePage } from "./parts"

export const title = "iPhone 18 Pro - 191"

// Figma 903:3704: a trial in progress. "Trial in progress, Day 12 of 28." over a
// violet ring at 82 days, the "On track" chip, and the dock with the menu open.
export default function IPhone18Pro191() {
  return (
    <PhonePage dock="twin-menu">
      <CardStack>
        <GlowCard className="h-[461px] items-center justify-between p-[30px]">
          <div className="flex flex-col items-center gap-2.5 text-center">
            <h1 className="text-[30px] leading-9 font-medium text-foreground">Trial in progress</h1>
            <p className="text-base leading-5 text-foreground">Day 12 of 28.</p>
          </div>
          <TrialRing value={82} />
          <StatusChip className="h-[23px] px-2.5">On track</StatusChip>
        </GlowCard>
      </CardStack>
    </PhonePage>
  )
}

/** The 240px ring: lavender track, violet progress from the top, the count in the middle. */
function TrialRing({ value }: { value: number }) {
  const size = 240
  const stroke = 26
  const r = (size - stroke) / 2
  const length = 2 * Math.PI * r
  return (
    <div className="relative size-[240px]" role="img" aria-label={`${value} days`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none" className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} className="stroke-lavender" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${(length * value) / 100} ${length}`}
          className="stroke-brand dark:stroke-primary"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5">
        <span className="text-[58px] leading-none font-medium text-foreground tabular-nums">{value}</span>
        <span className="text-sm leading-none text-subtle">days</span>
      </div>
    </div>
  )
}
