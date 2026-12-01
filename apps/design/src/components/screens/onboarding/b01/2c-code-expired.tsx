import { ButtonStack, PredictButton } from "@workspace/ui/predict/app"

import { CodeLinks, CodeStep } from "./parts"

export const title = "2c Code expired"

// Figma 933:992: the code has expired: empty cells, an amber line, and Send a new code as the main action.
export default function CodeExpired() {
  return (
    <CodeStep highlight={0} warning message="That code has expired. Send a new one.">
      <ButtonStack>
        <PredictButton block>Send a new code</PredictButton>
      </ButtonStack>
      <CodeLinks />
    </CodeStep>
  )
}
