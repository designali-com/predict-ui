import { ButtonStack, PredictButton } from "@workspace/ui/predict/app"

import { CodeLinks, CodeStep } from "./parts"

export const title = "2b Code does not match"

// Figma 931:1020: a wrong code: all six cells outlined in amber, a line saying it doesn't match, and a new code on offer.
export default function CodeDoesNotMatch() {
  return (
    <CodeStep
      code="482914"
      invalid
      warning
      message="That code doesn’t match. Enter it again, or send a new one."
    >
      <ButtonStack>
        <PredictButton variant="soft" block>
          Send a new code
        </PredictButton>
      </ButtonStack>
      <CodeLinks />
    </CodeStep>
  )
}
