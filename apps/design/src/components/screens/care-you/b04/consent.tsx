import { Shield } from "lucide-react"

import { DetailCard, DetailCardText } from "@workspace/ui/predict/app/care"
import { ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"

import { ToggleRow, VioletLink, YouCard, YouPage } from "./parts"

export const title = "Consent"

// Figma 1282:65604: Your consent: keeping reports (agreed at setup), clinic sharing, and the optional switches, all off.

const CONSENTS: [string, string][] = [
  ["Wearable data", "Readings from devices you connect."],
  ["Predict AI", "Reads your record to answer you."],
  ["WhatsApp reminders", "Visits and tests. No results in messages."],
  ["Research use", "Your record, name removed, in studies."],
  [
    "Come-back messages",
    "If you stop opening Predict, we may message you on WhatsApp or email. Off until you turn it on. They stop after 30 days.",
  ],
]

export default function Consent() {
  return (
    <YouPage>
      <YouCard title="Your consent" description="Switches start off. Off works at once.">
        <DetailCard title="Keep my reports" className="py-3.5">
          <DetailCardText>
            To use Predict, we keep your reports and explain them to you. You agreed when you set up Predict. To stop,
            delete your account.
          </DetailCardText>
        </DetailCard>
        <ListRow
          title="Sharing with your clinic"
          description="Mehta Health. You choose each kind."
          className="py-0.5"
          leading={
            <IconTile>
              <Shield aria-hidden />
            </IconTile>
          }
        />
        {CONSENTS.map(([name, detail]) => (
          <ToggleRow key={name} title={name} description={detail} className="py-[5px]" />
        ))}
        <VioletLink className="self-start">What each one means</VioletLink>
      </YouCard>
    </YouPage>
  )
}
