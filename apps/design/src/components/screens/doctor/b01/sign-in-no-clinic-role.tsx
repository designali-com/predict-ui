import { ButtonStack, PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CardNote, DoctorCard, SignInScene } from "./parts"

export const title = "Sign in: no clinic role"

// Figma 1270:8236: signed in without a clinic role: what to do, Use another account, or I am a patient.
export default function SignInNoClinicRole() {
  return (
    <SignInScene title="No clinic role yet" lead="You are signed in, but this account is not on a clinic team.">
      <DoctorCard className="mt-[59px]">
        <CardNote title="What to do" tone="subtle">
          Ask your clinic admin to add this email. Then sign in again.
        </CardNote>
      </DoctorCard>
      <ButtonStack className="mt-[61px]">
        <PredictButton block>Use another account</PredictButton>
        <PredictButton variant="accent" block className="text-sm">
          I am a patient
        </PredictButton>
      </ButtonStack>
    </SignInScene>
  )
}
