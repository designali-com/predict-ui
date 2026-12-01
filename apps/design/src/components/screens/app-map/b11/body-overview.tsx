import { GoodToKnow, LavenderCard, StatusChip, WhitePage } from "./parts"

export const title = "Body overview"

// Figma 917:1635: Body, all systems. A ring 5 of 6 in range with "1 to watch",
// a note, and the dock with Body selected. (The app map shows this frame dimmed.)

const SIZE = 240
const STROKE = 16
const R = 106
const CIRCUMFERENCE = 2 * Math.PI * R

function SystemsRing({ inRange, total }: { inRange: number; total: number }) {
  const shown = (inRange / total) * CIRCUMFERENCE
  return (
    <div className="relative size-[240px] shrink-0" role="img" aria-label={`${inRange} of ${total} body systems in range`}>
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 size-full -rotate-90" aria-hidden>
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={R}
          fill="none"
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={`${shown} ${CIRCUMFERENCE}`}
          className="stroke-brand dark:stroke-primary"
        />
      </svg>
      <span className="absolute inset-x-0 top-[75px] text-center text-[58px] leading-none font-medium whitespace-nowrap text-foreground tabular-nums">
        {inRange} of {total}
      </span>
      <span className="absolute inset-x-0 top-[147px] text-center text-sm leading-none text-subtle">in range</span>
    </div>
  )
}

export default function BodyOverview() {
  return (
    <WhitePage title="Body" lead="All systems" back={false} dock="body">
      <LavenderCard padding="lg" className="items-center gap-3">
        <SystemsRing inRange={5} total={6} />
        <StatusChip>1 to watch</StatusChip>
      </LavenderCard>
      <GoodToKnow>Placeholder values for design review.</GoodToKnow>
    </WhitePage>
  )
}
