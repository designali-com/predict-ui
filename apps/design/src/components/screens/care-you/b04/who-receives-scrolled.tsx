import { WordsList, YouCard, YouPage } from "./parts"

export const title = "Who receives: scrolled"

// Figma 1282:64712: "Who receives your data" scrolled down: each company by name, what it gets, why and where.

const RECEIVERS: [string, ...string[]][] = [
  [
    "Google, phone notifications",
    "Your phone's notification code and a line with no health value",
    "To send you a notification · Outside India",
  ],
  [
    "Meta, WhatsApp",
    "Your number and the message",
    "To send your code, and reminders or come-back messages if you turn them on · Outside India",
  ],
  ["SMS company, name to confirm", "Your number and the code", "To sign you in by SMS · Place to confirm"],
  [
    "DigiLocker",
    "A guardian's request to prove they are an adult. Only if you agree for someone under 18",
    "So that only an adult can agree · Place to confirm",
  ],
  ["Resend", "Your name, email address and the emails we send you", "To send you email · Outside India"],
  ["Cal.com", "Your name, email and the time of your visit", "To book a visit · Outside India"],
  ["Razorpay", "The amount, an order number and what you type on its page", "To take payment · Place to confirm"],
]

export default function WhoReceivesScrolled() {
  return (
    <YouPage>
      <YouCard title="Who receives your data" description="Scrolled.">
        <WordsList label="Who receives your data" items={RECEIVERS} />
      </YouCard>
    </YouPage>
  )
}
