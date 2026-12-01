import { ButtonStack, PredictButton } from "@workspace/ui/predict/app"

import { CodeLinks, CodeStep } from "./parts"

export const title = "2 Code"

// Figma 931:990: entering the WhatsApp code: three digits in, the fourth cell waiting, Open WhatsApp, and a resend on a timer.
export default function Code() {
  return (
    <CodeStep code="482" highlight={3} message="We check it as soon as you enter the sixth digit.">
      <ButtonStack className="gap-3">
        <PredictButton block>Open WhatsApp</PredictButton>
        <PredictButton variant="soft" block disabled>
          Send a new code in 0:24
        </PredictButton>
      </ButtonStack>
      <CodeLinks />
    </CodeStep>
  )
}
