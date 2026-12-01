import { ButtonStack, PredictButton } from "@workspace/ui/predict/app"

import { CodeLinks, CodeStep } from "./parts"

export const title = "2d Too many tries"

// Figma 933:1027: locked after too many tries: faded cells, an amber line, and a new code only when the timer ends.
export default function TooManyTries() {
  return (
    <CodeStep
      disabled
      warning
      message="Too many tries. You can ask for a new code when the timer ends."
    >
      <ButtonStack>
        <PredictButton variant="soft" block disabled>
          New code in 9:32
        </PredictButton>
      </ButtonStack>
      <CodeLinks sms={false} />
    </CodeStep>
  )
}
