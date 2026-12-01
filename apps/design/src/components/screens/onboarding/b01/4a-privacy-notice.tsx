import { BackButton, StatusBar, VioletBackdrop } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { PageHeading, PromiseCard, PromiseSection } from "./parts"

export const title = "4a Privacy notice"

// Figma 933:1062: the full privacy notice (a 1345px page that scrolls): what is collected, why, and each company that receives it, with what, why and where.

const companies = [
  {
    name: "Amazon Web Services",
    what: "What passes between your phone and Predict",
    why: "To run the app",
    where: "India (Mumbai)",
  },
  {
    name: "Supabase",
    what: "Everything in your account, report files and photos included",
    why: "To store it",
    where: "India (Mumbai)",
  },
  {
    name: "Google, on Vertex AI",
    what: "Your message, and what it needs from your record. Only after you say yes to Predict AI",
    why: "To answer you",
    where: "India (Mumbai)",
  },
  {
    name: "Claude, on Amazon Bedrock",
    what: "The same as Google, on Vertex AI. Only after you say yes to Predict AI",
    why: "To answer you",
    where: "India (Mumbai)",
  },
  {
    name: "Google, Gemini for food photos",
    what: "Meal and label photos you send",
    why: "To read the food",
    where: "Place to confirm",
  },
  {
    name: "Google, sign-in",
    what: "That you signed in to Predict, and when. Only if you sign in with Google",
    why: "To sign you in",
    where: "Outside India",
  },
  {
    name: "Apple, sign-in",
    what: "That you signed in to Predict, and when. Only if you sign in with Apple",
    why: "To sign you in",
    where: "Place to confirm",
  },
  {
    name: "Google, phone notifications",
    what: "Your phone’s notification code and a line with no health value",
    why: "To send you a notification",
    where: "Outside India",
  },
  {
    name: "Meta, WhatsApp",
    what: "Your number and the message",
    why: "To send your code, and reminders or come-back messages if you turn them on",
    where: "Outside India",
  },
]

export default function PrivacyNotice() {
  return (
    <Screen>
      <StatusBar className="bg-background/80 backdrop-blur-md" />
      <div className="h-full overflow-y-auto overscroll-contain">
        <div className="relative isolate flex min-h-[1345px] flex-col items-center pt-14 pb-10">
          <VioletBackdrop className="top-[471px]" />
          <BackButton className="absolute top-14 left-4" />
          <div className="mt-14 flex flex-col items-center">
            <PageHeading
              title="Privacy notice"
              lead="Draft for approval, 26 Nov 2026."
              titleWidth={248}
              leadWidth={313}
              leadGap={10}
            />
          </div>
          <PromiseCard className="mt-[15px] gap-3.5">
            <PromiseSection size="sm" title="What we collect">
              Name, number, birth date. Reports you add. Readings and logs, if you add them.
            </PromiseSection>
            <PromiseSection size="sm" title="Why we use it">
              To find your test, keep your reports and explain them. Anything more asks you first.
            </PromiseSection>
            <PromiseSection size="sm" title="Who receives it" className="gap-[9px]">
              <p className="text-[13px] text-subtle">Each company, what it gets, and why.</p>
              <ul className="flex flex-col gap-[9px]">
                {companies.map((company) => (
                  <li key={company.name} className="flex flex-col gap-px text-[13px] text-subtle">
                    <span className="text-sm font-medium text-foreground">{company.name}</span>
                    <span>{company.what}</span>
                    <span>{company.why}</span>
                    <span className="font-medium">{company.where}</span>
                  </li>
                ))}
              </ul>
            </PromiseSection>
          </PromiseCard>
        </div>
      </div>
    </Screen>
  )
}
