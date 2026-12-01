import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { PageLead, PageTitle, StatusBar, VioletBackdrop } from "@workspace/ui/predict/app/app-page"

import { Screen } from "../../screen"

export const title = "Learning your normal (night 6 of 14)"

// Figma 915:2670: Learning your normal, night 6 of 14, the gauge collecting at
// 84% before the score starts. The frame is drawn at 40% opacity in the map.
const SEGMENTS = 22

function CollectingGauge({ percent }: { percent: number }) {
  const filled = Math.round((percent / 100) * SEGMENTS)
  return (
    <div className="relative size-[243px]">
      <svg viewBox="0 0 243 243" className="size-full" aria-hidden>
        {Array.from({ length: SEGMENTS }, (_, index) => {
          const angle = ((index + 0.5) / SEGMENTS) * 2 * Math.PI
          const sin = Math.sin(angle)
          const cos = Math.cos(angle)
          return (
            <line
              key={index}
              x1={121.5 + sin * 80}
              y1={121.5 - cos * 80}
              x2={121.5 + sin * 106}
              y2={121.5 - cos * 106}
              strokeWidth={15}
              strokeLinecap="round"
              className={index < filled ? "stroke-brand dark:stroke-primary" : "stroke-foreground/15"}
            />
          )
        })}
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[45.5px] leading-none font-medium text-foreground">
        {percent}%
      </span>
    </div>
  )
}

export default function LearningYourNormal() {
  return (
    <Screen className="opacity-40">
      <VioletBackdrop />
      <StatusBar />
      <PageTitle className="absolute top-[112px] left-1/2 w-[248px] -translate-x-1/2 text-center">
        Learning your normal
      </PageTitle>
      <PageLead className="absolute top-[215px] left-1/2 w-[313px] -translate-x-1/2 text-center">
        Night 6 of 14.
      </PageLead>

      <GlassCard
        tint={0.55}
        role="progressbar"
        aria-label="Learning your normal"
        aria-valuenow={84}
        aria-valuemin={0}
        aria-valuemax={100}
        className="absolute top-[258px] left-1/2 flex h-[408px] w-[381px] -translate-x-1/2 flex-col items-center justify-center gap-[35px] rounded-[40px] bg-lavender/20 p-[30px] shadow-surface"
      >
        <CollectingGauge percent={84} />
        <p className="text-base leading-5 text-foreground">Collecting</p>
      </GlassCard>

      <p className="absolute top-[724px] left-1/2 w-[190px] -translate-x-1/2 text-center text-sm leading-5 text-white">
        Your score starts once we know what is normal for you.
      </p>
    </Screen>
  )
}
