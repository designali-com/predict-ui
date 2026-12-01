import { CarePage, RecipientsCard } from "./parts"

export const title = "Who receives: end"

// Figma 1282:63760: "Who receives your data" scrolled to the end. The lab,
// the clinic, device makers, the speech service, Google Analytics and Open
// Food Facts.
export default function WhoReceivesEnd() {
  return (
    <CarePage>
      <RecipientsCard
        top={140}
        description="Scrolled to the end."
        gap={19}
        recipients={[
          {
            name: "Lab, name to confirm",
            what: "Your blood test order and sample",
            why: "To run the test · Place to confirm",
          },
          {
            name: "Your clinic",
            what: "What you switch on, your visits and your orders",
            why: "To care for you · India (Mumbai)",
          },
          {
            name: "Device makers: Ultrahuman, Oura, Whoop, Garmin, Polar, Suunto, Dexcom, Abbott (LibreLinkUp)",
            what: "Your sign-in with the one you connect, and that you connected Predict",
            why: "So your readings can come in · Place to confirm",
          },
          {
            name: "Your phone's speech service",
            what: "What you say, if you use voice and your phone cannot turn it into text by itself",
            why: "To turn it into text · Place to confirm",
          },
          {
            name: "Google Analytics",
            what: "The pages you visit on our website, if you agree. No health data",
            why: "To see how the website is used · Outside India",
          },
          {
            name: "Open Food Facts",
            what: "Your phone's internet address, when a product photo loads",
            why: "To show the photo · Place to confirm",
          },
        ]}
      />
    </CarePage>
  )
}
