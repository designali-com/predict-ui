import { TwinCard, TwinPage } from "./parts"

export const title = "Blood score"

/** The score ring: 240px, a thick violet arc over a lavender track. */
function ScoreRing({ score }: { score: number }) {
  const size = 240
  const stroke = 26
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  return (
    <div role="img" aria-label={`Blood score ${score} of 100`} className="relative size-[240px]">
      <svg aria-hidden width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-lavender" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${(c * score) / 100} ${c}`}
          className="stroke-brand dark:stroke-primary"
        />
      </svg>
      <p className="absolute top-[75px] left-1/2 -translate-x-1/2 text-[58px] leading-none font-medium tabular-nums">
        {score}
      </p>
      <p className="absolute top-[147px] left-1/2 -translate-x-1/2 text-sm text-subtle">of 100</p>
    </div>
  )
}

// Figma 1218:47281: the blood score, 82 of 100 on AHA Life's Essential 8 with
// all eight parts, and what the score is made of.
export default function BloodScore() {
  return (
    <TwinPage>
      <TwinCard innerClassName="items-center">
        <div className="flex h-[396px] flex-col items-center justify-between">
          <div className="flex flex-col items-center gap-2.5 whitespace-nowrap">
            <h1 className="text-[30px] leading-9 font-medium">Blood score</h1>
            <p className="text-base leading-5">AHA Life’s Essential 8</p>
          </div>
          <ScoreRing score={82} />
          <span className="flex h-[23px] w-[82px] items-center justify-center rounded-full bg-lavender text-xs">
            8 of 8 parts
          </span>
        </div>
      </TwinCard>
      <TwinCard>
        <p className="text-base leading-[1.25] font-medium">A wellness score, not a diagnosis.</p>
        <p className="w-[292px] text-sm leading-[1.25] text-subtle">
          Eight equal parts: diet, activity, nicotine, sleep, body mass, cholesterol, blood sugar, blood pressure.
          Blood gives two of them.
        </p>
      </TwinCard>
    </TwinPage>
  )
}
