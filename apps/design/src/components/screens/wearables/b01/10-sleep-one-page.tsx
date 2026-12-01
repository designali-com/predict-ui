import { SleepStages } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { GlowCard, MetricCard, MetricPage, NoteCard, SourceRow } from "./parts"

export const title = "10 Sleep, one page"

// Figma 1273:51361: Sleep on the same page as every measure. 7 h 40 m asleep
// against an 8 h 20 m usual, then the night's stages from 11:10 pm to 7:10 am.

const NIGHT = [
  { stage: "light", minutes: 21 },
  { stage: "deep", minutes: 24 },
  { stage: "light", minutes: 25 },
  { stage: "rem", minutes: 11 },
  { stage: "awake", minutes: 3 },
  { stage: "light", minutes: 33 },
  { stage: "deep", minutes: 17 },
  { stage: "light", minutes: 21 },
  { stage: "rem", minutes: 17 },
  { stage: "awake", minutes: 4 },
  { stage: "light", minutes: 28 },
  { stage: "deep", minutes: 8 },
  { stage: "light", minutes: 14 },
  { stage: "rem", minutes: 17 },
  { stage: "awake", minutes: 3 },
  { stage: "light", minutes: 15 },
  { stage: "rem", minutes: 16 },
] as const

export default function SleepOnePage() {
  return (
    <Screen>
      <MetricPage range="week">
        <MetricCard
          title="Sleep"
          value="7 h 40 m"
          unit="asleep"
          size="md"
          sentence="7 h 40 m asleep, 40 min under your usual."
        >
          <SleepStages
            asleepMinutes={460}
            usualMinutes={500}
            usualLabel="8 h 20 m, your usual"
            segments={[...NIGHT]}
            start="11:10 pm"
            end="7:10 am"
            aria-label="7 h 40 m asleep against a usual of 8 h 20 m. Light, deep and REM sleep through the night, awake three times briefly."
            role="img"
          />
        </MetricCard>
        <GlowCard>
          <NoteCard title="Next">See how tonight reads.</NoteCard>
          <SourceRow>21 of the last 28 nights. See how sure we are.</SourceRow>
        </GlowCard>
      </MetricPage>
    </Screen>
  )
}
