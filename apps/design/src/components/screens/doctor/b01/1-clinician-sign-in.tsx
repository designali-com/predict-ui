import { ButtonStack, PredictButton } from "@workspace/ui/predict/app/predict-button"

import { SignInField, SignInScene } from "./parts"

export const title = "1 Clinician sign in"

// Figma 1258:58102: Clinician sign in: work email and password, Sign in, Email me a code, and how the clinic role works.
export default function ClinicianSignIn() {
  return (
    <SignInScene title="Clinician sign in" lead="For doctors, nutritionists and physiotherapists.">
      <form className="mt-9 flex flex-col items-center gap-[21px]" onSubmit={(event) => event.preventDefault()}>
        <SignInField label="Work email" type="email" autoComplete="email" placeholder="name@example.com" />
        <SignInField label="Password" type="password" autoComplete="current-password" placeholder="Password" />
        <ButtonStack className="mt-[18px]">
          <PredictButton type="submit" block>
            Sign in
          </PredictButton>
          <PredictButton type="button" variant="accent" block className="text-sm">
            Email me a code
          </PredictButton>
        </ButtonStack>
      </form>
      <p className="mt-[39px] w-[222px] text-center text-[13px] leading-[1.25] text-tint underline decoration-from-font underline-offset-2">
        Your clinic admin sets your role. Each time you open Predict, your phone asks for its fingerprint, face or PIN.
      </p>
    </SignInScene>
  )
}
