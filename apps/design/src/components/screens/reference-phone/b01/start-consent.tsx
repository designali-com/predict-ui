import { PredictButton } from "@workspace/ui/predict/app"

import { ChoiceSwitch, GlowLink, LavenderGlassCard, StartHeading, StartPage, StartSlot } from "./parts"

export const title = "Start / Consent"

// Figma 903:177: "Your choices" before starting. A glass card of four switches
// (Predict AI and keeping reports on, WhatsApp reminders and research off),
// Agree and continue, and Read the full notice.
export default function StartConsent() {
  return (
    <StartPage>
      <StartHeading title="Your choices" lead="Change any time in You." top={232} leadTop={287} />
      <LavenderGlassCard
        className="absolute top-[346px] left-[78px] h-[280px] w-[245px]"
        innerClassName="justify-between p-[30px]"
      >
        <ChoiceSwitch label="Predict AI can read my record" defaultChecked />
        <ChoiceSwitch label="WhatsApp reminders" />
        <ChoiceSwitch label="Research, name removed" />
        <ChoiceSwitch label="Keep my reports and guide me" defaultChecked />
      </LavenderGlassCard>
      <StartSlot top={665}>
        <PredictButton block>Agree and continue</PredictButton>
      </StartSlot>
      <StartSlot top={725} className="flex h-12 items-center justify-center">
        <GlowLink className="text-sm">Read the full notice</GlowLink>
      </StartSlot>
    </StartPage>
  )
}
