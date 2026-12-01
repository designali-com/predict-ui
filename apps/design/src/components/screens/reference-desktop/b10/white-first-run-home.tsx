import { DesktopPage, GoodToKnow, RingCard } from "./parts"

export const title = "White: First run / Home"

// Figma 903:17615: first-run home on desktop, "Welcome, Shivam", a Form ring at 76 marked Steady, with the dock.
export default function WhiteFirstRunHome() {
  return (
    <DesktopPage
      title="Home"
      lead="Welcome, Shivam"
      aside={<GoodToKnow>Placeholder values for design review.</GoodToKnow>}
      dock="today"
    >
      <RingCard value="76" label="Form" progress={0.76} status="Steady" />
    </DesktopPage>
  )
}
