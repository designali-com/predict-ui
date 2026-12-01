import { BackButton, StatusBar, TopBar, VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { Screen } from "../../screen"

export const title = "4a Privacy notice, scrolled"

// Figma 1071:4485: the privacy notice scrolled to its end: who receives your data, how long it is kept, your rights and the grievance contact.

const recipients: { name: string; what: string; why: string; where: string }[] = [
  { name: "SMS company, name to confirm", what: "Your number and the code", why: "To sign you in by SMS", where: "Place to confirm" },
  {
    name: "DigiLocker",
    what: "A guardian's request to prove they are an adult. Only if you agree for someone under 18",
    why: "So that only an adult can agree",
    where: "Place to confirm",
  },
  { name: "Resend", what: "Your name, email address and the emails we send you", why: "To send you email", where: "Outside India" },
  { name: "Cal.com", what: "Your name, email and the time of your visit", why: "To book a visit", where: "Outside India" },
  {
    name: "Razorpay",
    what: "The amount, an order number and what you type on its page",
    why: "To take payment",
    where: "Place to confirm",
  },
  { name: "Lab, name to confirm", what: "Your blood test order and sample", why: "To run the test", where: "Place to confirm" },
  { name: "Your clinic", what: "What you switch on, your visits and your orders", why: "To care for you", where: "India (Mumbai)" },
  {
    name: "Device makers: Ultrahuman, Oura, Whoop, Garmin, Polar, Suunto, Dexcom, Abbott (LibreLinkUp)",
    what: "Your sign-in with the one you connect, and that you connected Predict",
    why: "So your readings can come in",
    where: "Place to confirm",
  },
  {
    name: "Your phone's speech service",
    what: "What you say, if you use voice and your phone cannot turn it into text by itself",
    why: "To turn it into text",
    where: "Place to confirm",
  },
  {
    name: "Google Analytics",
    what: "The pages you visit on our website, if you agree. No health data",
    why: "To see how the website is used",
    where: "Outside India",
  },
  {
    name: "Open Food Facts",
    what: "Your phone's internet address, when a product photo loads",
    why: "To show the photo",
    where: "Place to confirm",
  },
]

const sections: { title: string; text: string }[] = [
  {
    title: "How long we keep it",
    text: "Until you delete your account, plus 30 days to undo. Your clinic’s record, its contact details for you and your consent record stay, unlinked.",
  },
  {
    title: "Your rights",
    text: "See, correct, erase, withdraw, nominate. Complain to us, or to the Data Protection Board of India.",
  },
  { title: "Grievance contact", text: "Founder, Predict. Email to be added." },
]

export default function PrivacyNoticeScrolled() {
  return (
    <Screen>
      <StatusBar className="bg-background/80 backdrop-blur-sm" />
      <TopBar start={<BackButton />} className="absolute inset-x-0 top-0" />
      <div className="h-full overflow-y-auto">
        <div className="relative h-[1432px]">
          <div className="absolute inset-x-0 bottom-0 h-[874px]">
            <VioletBackdrop />
          </div>
          <SurfaceCard
            radius="md"
            padding="none"
            className="absolute top-[112px] left-[28px] w-[346px] items-center gap-3.5 bg-tint p-7"
          >
            <ul className="flex w-[290px] flex-col gap-[9px] leading-[1.25]">
              {recipients.map((r) => (
                <li key={r.name} className="flex flex-col gap-px text-[13px] text-subtle">
                  <p className="text-sm font-medium text-foreground">{r.name}</p>
                  <p>{r.what}</p>
                  <p>{r.why}</p>
                  <p className="font-medium">{r.where}</p>
                </li>
              ))}
            </ul>
            {sections.map((s) => (
              <section key={s.title} className="flex w-[290px] flex-col gap-1 leading-[1.25]">
                <h2 className="text-[15px] font-medium text-foreground">{s.title}</h2>
                <p className="text-[13px] text-subtle">{s.text}</p>
              </section>
            ))}
          </SurfaceCard>
        </div>
      </div>
    </Screen>
  )
}
