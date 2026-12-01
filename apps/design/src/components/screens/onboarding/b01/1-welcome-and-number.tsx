import { WelcomeScreen } from "./parts"

export const title = "1 Welcome and number"

// Figma 931:969: the first screen: "Your blood report, explained", an example result card, the mobile number and two ways to sign in.
export default function WelcomeAndNumber() {
  return (
    <WelcomeScreen
      eyebrow="Example, not your result"
      cardTitle="Vitamin D 31 ng/mL"
      cardText="In your lab’s range, 30 to 100, near the low limit. Retest Vitamin D in March."
      help="The code comes on WhatsApp. Your number signs you in and finds your test."
    />
  )
}
