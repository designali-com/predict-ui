import { GoodToKnow, LogCard, PageAction, PlainPage } from "./parts"

export const title = "Quick log: Today"

// Figma 915:826: Today, your log so far. Lunch 520 kcal, a 5 km run and six
// glasses of water, a note, Log something, and the dock.
export default function QuickLogToday() {
  return (
    <PlainPage title="Today" lead="Your log so far." dock>
      <LogCard title="Lunch" detail="520 kcal" />
      <LogCard title="Run" detail="5 km" />
      <LogCard title="Water" detail="6 glasses" />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PageAction>Log something</PageAction>
    </PlainPage>
  )
}
