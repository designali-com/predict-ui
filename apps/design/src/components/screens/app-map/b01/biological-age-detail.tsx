import { CardHead, Stat, StatsCard, TwinCard, TwinPage } from "./parts"

export const title = "Biological age detail"

// Figma 915:11003: biological age 42 on a ruler, the bracket marking the span
// it sits in, "3.6 years younger than your calendar age", and a card with
// Actual 36, Change -2 and Retest march.

const DENSE_STEP = 5.26
const leftTicks = Array.from({ length: 17 }, (_, i) => i * DENSE_STEP)
const rightTicks = Array.from({ length: 16 }, (_, i) => 255 + i * DENSE_STEP)
const middleTicks = [101.7, 119.1, 135.8, 152.9, 170, 187, 204.1, 221.2, 238.2]

function AgeRuler() {
  return (
    <div className="relative h-[131px] w-full">
      <p className="absolute inset-x-0 top-0 text-center text-[64px] leading-[67px] text-foreground tabular-nums">42</p>
      <p className="absolute inset-x-0 top-[66px] text-center text-xs leading-[1.2] text-foreground">Biological age</p>
      <svg
        viewBox="0 0 335 131"
        className="absolute inset-0 size-full overflow-visible"
        role="img"
        aria-label="A ruler of ages with a bracket around the span biological age 42 sits in."
      >
        <g className="stroke-foreground" strokeWidth="1">
          {[...leftTicks, ...rightTicks].map((x) => (
            <line key={x} x1={x} y1="95.6" x2={x} y2="127" />
          ))}
          {middleTicks.map((x) => (
            <line key={x} x1={x} y1="95.8" x2={x} y2="126.8" />
          ))}
        </g>
        <g className="stroke-brand dark:stroke-primary" strokeLinecap="round">
          <line x1="87" y1="75.7" x2="87" y2="128.3" strokeWidth="5.4" />
          <line x1="252" y1="75.7" x2="252" y2="128.3" strokeWidth="5.4" />
          <line x1="88" y1="84" x2="251" y2="84" strokeWidth="8" strokeLinecap="butt" />
        </g>
      </svg>
    </div>
  )
}

export default function BiologicalAgeDetail() {
  return (
    <TwinPage header="back" contentClassName="pt-10 gap-[18px]">
      <TwinCard className="items-center gap-10 px-[23px]">
        <div className="w-full px-[7px]">
          <CardHead title="Biological age" detail="2 results here are above range." />
        </div>
        <AgeRuler />
        <p className="w-[300px] text-center text-[21px] leading-6 text-foreground">
          3.6 years younger than your calendar age
        </p>
      </TwinCard>
      <StatsCard className="py-[23px]">
        <Stat label="Actual" value="36" />
        <Stat label="Change" value="-2" />
        <Stat label="Retest" value="march" />
      </StatsCard>
    </TwinPage>
  )
}
