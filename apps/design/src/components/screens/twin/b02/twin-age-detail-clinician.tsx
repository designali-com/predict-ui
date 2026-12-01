import { CardHeading, TwinCard, TwinPage } from "./parts"

export const title = "Twin Age detail (clinician)"

/** Fine ticks either side of the bracket, sparser ticks inside it. */
const TICKS = [
  ...Array.from({ length: 16 }, (_, i) => round(i * 4.63)),
  ...Array.from({ length: 9 }, (_, i) => round(84.26 + i * 15.02)),
  ...Array.from({ length: 17 }, (_, i) => round(217.6 + i * 4.63)),
]

function round(n: number) {
  return Math.round(n * 100) / 100
}

/** The bracket from calendar age to Twin Age on a ruler, with 42 over it. */
function AgeRuler() {
  return (
    <div
      role="img"
      aria-label="Twin Age 42, against a calendar age of 38"
      className="relative h-[131px] w-full text-foreground"
    >
      <svg aria-hidden width={298} height={131} viewBox="0 0 298 131" fill="none" className="absolute inset-0">
        {TICKS.map((x) => (
          <line key={x} x1={x + 0.5} y1={95.6} x2={x + 0.5} y2={127} stroke="currentColor" strokeWidth={1} />
        ))}
        <g className="text-brand dark:text-primary" stroke="currentColor">
          <line x1={66} y1={73} x2={66} y2={131} strokeWidth={5.4} />
          <line x1={209} y1={73} x2={209} y2={131} strokeWidth={5.4} />
          <line x1={66} y1={88} x2={209} y2={88} strokeWidth={8} />
        </g>
      </svg>
      <p className="absolute top-0 left-[136px] w-[110px] -translate-x-1/2 text-center text-[64px] leading-[67px] tabular-nums">
        42
      </p>
      <p className="absolute top-[66px] left-[135px] -translate-x-1/2 text-xs leading-[1.2] whitespace-nowrap">Twin Age</p>
    </div>
  )
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex w-[88px] flex-col gap-1 rounded-[12px] bg-lavender py-2 pl-4">
      <span className="text-xs leading-none">{label}</span>
      <span className="text-[21px] leading-6">{value}</span>
    </div>
  )
}

// Figma 1215:46474: the Twin Age detail a clinician sees: 42 on a ruler
// bracketed from calendar age, the gap in words, what the estimate is and is
// not, and the calendar age, retest month and marker count.
export default function TwinAgeDetailClinician() {
  return (
    <TwinPage>
      <TwinCard>
        <CardHeading title="Twin Age" line="From your 12 Nov report" />
        <AgeRuler />
        <p className="text-[21px] leading-6">3.6 years above your calendar age, 38</p>
        <p className="w-[307px] text-sm leading-[1.25] text-subtle">
          A model estimate of biological age, not a measurement. It moves with which markers your panel had. No margin
          of error is computed. The gap is a distance, not a verdict.
        </p>
        <div className="flex w-full justify-between">
          <Fact label="Calendar" value="38" />
          <Fact label="Retest" value="March" />
          <Fact label="Markers" value="24" />
        </div>
      </TwinCard>
    </TwinPage>
  )
}
