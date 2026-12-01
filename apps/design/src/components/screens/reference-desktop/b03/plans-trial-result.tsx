import { ListGroup, ListRow } from "@workspace/ui/predict/app"
import { DesktopPage, GoodToKnow, ListCard, ToneChip, WideLayout } from "./parts"

export const title = "Plans / Trial result"

// Figma 903:12333: before and after a trial: vitamin D and sleep up, HRV the same.
const RESULTS = [
  { name: "Vitamin D", change: "31 to 38", verdict: "Up", tone: "success" },
  { name: "Sleep", change: "6.9 to 7.2 h", verdict: "Up", tone: "success" },
  { name: "HRV", change: "52 to 52", verdict: "Same", tone: "warning" },
] as const

export default function PlansTrialResult() {
  return (
    <DesktopPage>
      <WideLayout
        title="Trial result"
        lead="Before and after."
        side={<GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>}
      >
        <ListCard>
          <ListGroup divided>
            {RESULTS.map((row) => (
              <ListRow
                key={row.name}
                static
                title={<span className="font-medium">{row.name}</span>}
                meta={row.change}
                trailing={<ToneChip tone={row.tone}>{row.verdict}</ToneChip>}
                className="gap-2.5 px-3 py-3.5"
              />
            ))}
          </ListGroup>
        </ListCard>
      </WideLayout>
    </DesktopPage>
  )
}
