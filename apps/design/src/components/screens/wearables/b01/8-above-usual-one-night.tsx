import { Screen } from "../../screen"
import { GlowCard, MetricCard, MetricPage, NightsPlot, NoteCard, SourceRow, weekLabels } from "./parts"

export const title = "8 Above usual, one night"

// Figma 1273:51047: one night above the usual. 65 bpm sits over the band with
// a ring round it; the page says one night tells little and to see tonight.

export default function AboveUsualOneNight() {
  return (
    <Screen>
      <MetricPage range="week">
        <MetricCard
          value="65"
          sentence="65 bpm is above your usual range so far, 55 to 62. One night on its own tells us little."
        >
          <NightsPlot
            values={[58, 57, 59, 58, 60, 57, 65]}
            low={55}
            high={62}
            halo
            labels={weekLabels()}
            width={340}
            label="Resting heart rate, last 7 nights: 58, 57, 59, 58, 60, 57 inside your usual, and 65 last night, above it."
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
