import { DesktopPage, GoodToKnow, PLACEHOLDER_VALUES, RingCard, WideLayout } from "./parts"

export const title = "White: First run / Sync"

// Figma 903:17563: the first sync. A ring at 60 percent, "Working", and a Good to know note.
export default function WhiteFirstRunSync() {
  return (
    <DesktopPage>
      <WideLayout title="Syncing" lead="First sync" side={<GoodToKnow>{PLACEHOLDER_VALUES}</GoodToKnow>}>
        <RingCard value={60} max={100} caption="percent" status="Working" />
      </WideLayout>
    </DesktopPage>
  )
}
