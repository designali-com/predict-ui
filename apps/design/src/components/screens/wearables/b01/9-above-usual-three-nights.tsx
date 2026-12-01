import { Screen } from "../../screen"
import { GlowCard, MetricCard, MetricPage, NightsPlot, NoteCard, SourceRow, weekLabels } from "./parts"

export const title = "9 Above usual, three nights"

// Figma 1273:51241: three nights in a row above the usual (63, 64 and 65).
// The dots climb over the band; a watch cannot say why.

export default function AboveUsualThreeNights() {
  return (
    <Screen>
      <MetricPage range="week">
        <MetricCard
          value="65"
          sentence="Your last 3 nights, 63, 64 and 65, were above your usual range so far, 55 to 62. A watch cannot say why."
        >
          <NightsPlot
            values={[58, 57, 59, 58, 63, 64, 65]}
            low={55}
            high={62}
            halo
            labels={weekLabels()}
            width={340}
            label="Resting heart rate, last 7 nights: 58, 57, 59, 58 inside your usual, then 63, 64 and 65 last night, above it."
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
