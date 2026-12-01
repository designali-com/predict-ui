import { Shield } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { FamilyCard } from "../b01/parts"
import { StepPage } from "./parts"

export const title = "K2 Two steps"

// Figma 977:3940: the two checks before a guardian can agree for Aarav.
// DigiLocker first, then an ID photo a person at Predict checks.
const STEPS = [
  { name: "DigiLocker", text: "Shows that you are an adult. Predict stores no ID image from it." },
  { name: "ID photo", text: "A person at Predict checks it within 1 working day. Kept until Aarav turns 18." },
]

export default function TwoSteps() {
  return (
    <StepPage
      strip="2 steps left"
      top={198}
      icon={<Shield fill="currentColor" strokeWidth={1.5} />}
      title="Two steps, both needed"
      text="So that only an adult can agree for Aarav."
      after={
        <FamilyCard className="static w-[346px] translate-x-0 gap-3">
          <ol className="flex flex-col gap-3">
            {STEPS.map((step, index) => (
              <li key={step.name} className="flex flex-col gap-3">
                <p className="py-3 text-base text-foreground">
                  <span className="me-2 tabular-nums">{index + 1}</span>
                  {step.name}
                </p>
                <p className="text-base leading-[1.3] text-subtle">{step.text}</p>
              </li>
            ))}
          </ol>
        </FamilyCard>
      }
    >
      <PredictButton block>Open DigiLocker</PredictButton>
    </StepPage>
  )
}
