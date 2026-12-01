import { WordsList, YouCard, YouPage } from "./parts"

export const title = "Privacy notice"

// Figma 1282:64911: Privacy notice (draft for approval): what we collect, why, who receives it, how long, your rights, grievance contact.

const NOTICE: [string, ...string[]][] = [
  ["What we collect", "Name, number, birth date. Reports you add. Readings and logs, if you add them."],
  ["Why we use it", "To find your test, keep your reports and explain them. Anything more asks you first."],
  ["Who receives it", "Every company, by name, with what it gets and why. Tap to see the list."],
  [
    "How long we keep it",
    "Until you delete your account, plus 30 days to undo. Your clinic’s record, its contact details for you and your consent record stay, unlinked.",
  ],
  ["Your rights", "See, correct, erase, withdraw, nominate. Complain to us, or to the Data Protection Board of India."],
  ["Grievance contact", "Founder, Predict. Email to be added."],
]

export default function PrivacyNotice() {
  return (
    <YouPage>
      <YouCard title="Privacy notice" description="Draft for approval.">
        <WordsList label="Privacy notice" items={NOTICE} />
      </YouCard>
    </YouPage>
  )
}
