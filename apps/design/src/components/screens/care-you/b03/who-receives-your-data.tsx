import { CarePage, RecipientsCard } from "./parts"

export const title = "Who receives your data"

// Figma 1282:64614: "Who receives your data", top of the list. Every company,
// what it gets, why and where: AWS, Supabase, the two AI models, Gemini for
// food photos, and Google and Apple sign-in.
export default function WhoReceivesYourData() {
  return (
    <CarePage>
      <RecipientsCard
        top={139}
        description="Every company: what it gets, why, and the place."
        gap={12}
        recipients={[
          {
            name: "Amazon Web Services",
            what: "What passes between your phone and Predict",
            why: "To run the app · India (Mumbai)",
          },
          {
            name: "Supabase",
            what: "Everything in your account, report files and photos included",
            why: "To store it · India (Mumbai)",
          },
          {
            name: "Google, on Vertex AI",
            what: "Your message, and what it needs from your record. Only after you say yes to Predict AI",
            why: "To answer you · India (Mumbai)",
          },
          {
            name: "Claude, on Amazon Bedrock",
            what: "The same as Google, on Vertex AI. Only after you say yes to Predict AI",
            why: "To answer you · India (Mumbai)",
          },
          {
            name: "Google, Gemini for food photos",
            what: "Meal and label photos you send",
            why: "To read the food · Place to confirm",
          },
          {
            name: "Google, sign-in",
            what: "That you signed in to Predict, and when. Only if you sign in with Google",
            why: "To sign you in · Outside India",
          },
          {
            name: "Apple, sign-in",
            what: "That you signed in to Predict, and when. Only if you sign in with Apple",
            why: "To sign you in · Place to confirm",
          },
        ]}
      />
    </CarePage>
  )
}
