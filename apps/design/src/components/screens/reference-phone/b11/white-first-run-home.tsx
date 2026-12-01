import { RingPage } from "./parts"

export const title = "White: First run / Home"

// Figma 903:6628: the first Home, "Welcome, Shivam". The Form ring at 76 with
// "Steady", a Good to know note, and the dock with Home selected.
export default function WhiteFirstRunHome() {
  return <RingPage title="Home" lead="Welcome, Shivam" dock="home" />
}
