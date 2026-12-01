import { WordsList, YouCard, YouPage } from "./parts"

export const title = "Consent: what each one means"

// Figma 1282:65511: What each consent means: reports, clinic sharing, wearables, Predict AI (who it reaches), WhatsApp, research, come-back messages.

const MEANINGS: [string, ...string[]][] = [
  ["Keep my reports", "We keep the reports you add and explain them to you. To stop, delete your account."],
  ["Sharing with your clinic", "Each kind of data has its own switch. Off means they see only a page you share."],
  ["Wearable data", "Readings come in from devices you connect. Off stops new ones."],
  [
    "Predict AI",
    "Messages reach Google, on Vertex AI, in India (Mumbai) and Anthropic's Claude, on Amazon Bedrock, in India (Mumbai). With them go the message, earlier messages in the chat, and what the question needs from your reports, your wearable data, and your own logs of doses, Mood and workouts.",
  ],
  ["WhatsApp reminders", "Visit and test reminders. No results or medicine names."],
  ["Research use", "Your record, with your name removed, may be used in studies."],
  [
    "Come-back messages",
    "If you stop opening Predict, we may message you on WhatsApp or email. Off until you turn it on. They stop after 30 days.",
  ],
]

export default function ConsentWhatEachOneMeans() {
  return (
    <YouPage>
      <YouCard title="What each one means" description="Change your mind any time.">
        <WordsList label="What each consent means" items={MEANINGS} />
      </YouCard>
    </YouPage>
  )
}
