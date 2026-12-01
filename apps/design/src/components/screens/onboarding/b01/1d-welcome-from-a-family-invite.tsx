import { WelcomeScreen } from "./parts"

export const title = "1d Welcome, from a family invite"

// Figma 1015:7359: the welcome screen opened from a family invite: the card says Rohan invited you, and the number should be the one the invite came to.
export default function WelcomeFromAFamilyInvite() {
  return (
    <WelcomeScreen
      eyebrow="Your invite is kept"
      cardTitle="Rohan invited you"
      cardText="To a family circle on Predict. You pick what Rohan can see. Nothing is on yet."
      help="Use the number the invite came to. The code comes on WhatsApp."
    />
  )
}
