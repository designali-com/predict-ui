import { GoodToKnow } from "../b01/parts"
import { ScoreCard, WhitePage } from "./parts"

export const title = "Home: welcome (score 76)"

// Figma 915:3792: the white Home on first run. "Home", "Welcome, Shivam", the
// Form ring at 76 marked Steady, Good to know, and the five-tab dock.
export default function HomeWelcomeScore76() {
  return (
    <WhitePage title="Home" lead="Welcome, Shivam" back={false} dock>
      <ScoreCard status="Steady" />
      <GoodToKnow>Placeholder values for design review.</GoodToKnow>
    </WhitePage>
  )
}
