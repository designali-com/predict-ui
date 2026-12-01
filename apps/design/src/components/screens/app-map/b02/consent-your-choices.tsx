import { PredictButton, SurfaceCard } from "@workspace/ui/predict/app"

import { At, ChoiceSwitch, StartHeading, StartMark, StartPage } from "./parts"

export const title = "Consent: Your choices"

// Figma 915:2551: the consent step: four switches (Predict AI and keeping reports on, reminders and research off), then agree, or read the full notice.
export default function ConsentYourChoices() {
  return (
    <StartPage>
      <StartMark top={82} />
      <StartHeading title="Your choices" lead="Change any time in You." titleTop={232} leadTop={287} />
      <At top={346}>
        <SurfaceCard padding="none" className="h-[280px] w-[245px] justify-between p-[30px]">
          <ChoiceSwitch label="Predict AI can read my record" defaultChecked />
          <ChoiceSwitch label="WhatsApp reminders" />
          <ChoiceSwitch label="Research, name removed" />
          <ChoiceSwitch label="Keep my reports and guide me" defaultChecked />
        </SurfaceCard>
      </At>
      <At top={665} className="w-[290px]">
        <PredictButton block>Agree and continue</PredictButton>
      </At>
      <At top={725} className="w-[290px]">
        <PredictButton
          variant="ghost"
          block
          className="text-sm leading-5 text-white underline decoration-from-font underline-offset-2 hover:bg-white/10"
        >
          Read the full notice
        </PredictButton>
      </At>
    </StartPage>
  )
}
