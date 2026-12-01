import { Screen } from "../../screen"
import { AskAiButton, GlowCard, MetricCard, MetricPage, NoteCard, ReminderRow, SourceRow } from "./parts"

export const title = "5 Night 1"

// Figma 1273:50539: the first night with a new watch. 58 bpm, 1 of 14 nights,
// one filled mark and 13 waiting, the bedtime reminder, what each night earns,
// the source and Ask AI.

function FirstNightMarks() {
  return (
    <div className="flex w-full flex-col gap-4">
      <div role="img" aria-label="1 of 14 nights" className="flex items-center gap-2.5 pl-1">
        <span aria-hidden className="size-4 shrink-0 rounded-full bg-brand dark:bg-primary" />
        {Array.from({ length: 13 }, (_, i) => (
          <span
            key={i}
            aria-hidden
            className="size-3.5 shrink-0 rounded-full border border-dashed border-brand/70 dark:border-primary/70"
          />
        ))}
      </div>
      <p className="text-[13px] leading-[1.25] text-subtle">At least 13 nights left. A missed night waits.</p>
    </div>
  )
}

export default function NightOne() {
  return (
    <Screen>
      <MetricPage>
        <MetricCard value="58" chip="1 of 14 nights" sentence="58 bpm last night, from your Apple Watch.">
          <FirstNightMarks />
        </MetricCard>
        <GlowCard>
          <ReminderRow />
          <NoteCard title="Each night earns a fact">
            Night 3: your nights so far. Night 5: a first early number, marked Early. Night 14: your usual range so
            far.
          </NoteCard>
          <SourceRow>1 night so far. See how sure we are.</SourceRow>
          <AskAiButton />
        </GlowCard>
      </MetricPage>
    </Screen>
  )
}
