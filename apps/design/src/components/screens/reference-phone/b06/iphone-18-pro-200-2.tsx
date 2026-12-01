import { SetupDate, SetupPage, SetupSelect, SetupTime } from "./parts"

export const title = "iPhone 18 Pro - 200"

// Figma 927:1060: "Book a visit" on Twin, "A few details to tune your plan.":
// the doctor (Dr. Mehta), a date and a time (10:30 AM), then Continue.

export default function IPhone18Pro200() {
  return (
    <SetupPage title="Book a visit" lead="A few details to tune your plan." action="Continue">
      <SetupSelect label="Doctor" options={["Dr. Mehta", "Dr. Rao"]} defaultValue="Dr. Mehta" />
      <SetupDate label="Date" />
      <SetupTime label="Time" placeholder="10:30 AM" />
    </SetupPage>
  )
}
