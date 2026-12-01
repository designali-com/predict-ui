import { Screen } from "../../screen"
import { AskAiButton, GlowCard, MetricCard, MetricPage, SourceRow } from "./parts"

export const title = "Day"

// Figma 1277:51503: the Day view of resting heart rate. One reading a night,
// so the night shows a single mark between 11:10 pm and 7:10 am.

export default function Day() {
  return (
    <Screen>
      <MetricPage range="day">
        <MetricCard value="58" when={null} chip="In your usual range so far">
          <div className="flex w-full flex-col gap-[19px]">
            <div
              role="img"
              aria-label="One reading last night, 58 bpm, in your usual range so far."
              className="relative h-[120px] w-full"
            >
              <span aria-hidden className="absolute inset-x-0 top-5 h-20 rounded-[10px] bg-brand/10 dark:bg-primary/15" />
              <span
                aria-hidden
                className="absolute top-1/2 left-1/2 size-2.5 -translate-1/2 rounded-full bg-brand dark:bg-primary"
              />
            </div>
            <div className="flex w-full justify-between text-xs text-subtle">
              <span>11:10 pm</span>
              <span>7:10 am</span>
            </div>
          </div>
        </MetricCard>
        <GlowCard>
          <SourceRow>One reading a night. See how sure we are.</SourceRow>
          <AskAiButton />
        </GlowCard>
      </MetricPage>
    </Screen>
  )
}
