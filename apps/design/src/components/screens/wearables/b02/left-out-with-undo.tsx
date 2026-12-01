import { UsualReadyCard, WatchSourceCard } from "./fix-it"
import { MetricPage, UndoToast } from "./parts"

export const title = "Left out, with undo"

// Figma 1278:52665: Resting heart rate after leaving a reading out: a toast says
// it stays in your record, with Undo.

export default function LeftOutWithUndo() {
  return (
    <MetricPage overlay={<UndoToast title="Reading left out" description="It stays in your record." top={682} />}>
      <UsualReadyCard />
      <WatchSourceCard />
    </MetricPage>
  )
}
