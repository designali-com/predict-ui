import { Screen } from "../../screen"
import { GlowCard, MetricCard, MetricPage, NightsPlot, NightsRow, NoteCard, weekLabels } from "./parts"

export const title = "6 Still learning"

// Figma 1273:50741: six nights in. No usual band yet, just the six nights and
// their spread (56 to 61), then 6 of 14 nights and the early score.

export default function StillLearning() {
  return (
    <Screen>
      <MetricPage>
        <MetricCard
          value="58"
          chip="6 of 14 nights"
          sentence="58 bpm last night. Your 6 nights so far ran from 56 to 61."
        >
          <NightsPlot
            values={[59, 57, 61, 56, 60, 58]}
            low={55}
            high={62}
            x0={66}
            band={false}
            spread={[56, 61]}
            labels={weekLabels(false)}
            width={340}
            label="Resting heart rate, 6 nights so far: 59, 57, 61, 56, 60 and 58 last night. Spread 56 to 61."
          />
        </MetricCard>
        <GlowCard>
          <h2 className="text-[15px] leading-[1.2] font-medium text-brand dark:text-primary">
            6 of 14 nights, at least 8 nights left
          </h2>
          <NightsRow soFar={6} />
          <p className="text-sm leading-5">A missed night waits. A break of more than 3 weeks starts the count again.</p>
          <NoteCard title="Your early score">
            Set against your 6 nights so far, which is too few to be your usual. It can still move. One tap from Today.
          </NoteCard>
        </GlowCard>
      </MetricPage>
    </Screen>
  )
}
