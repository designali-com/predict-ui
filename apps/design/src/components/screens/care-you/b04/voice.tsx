import { MessageSquare, Mic, Sparkle } from "lucide-react"

import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"

import { ToggleRow, YouCard, YouPage } from "./parts"

export const title = "Voice"

// Figma 1282:65087: Voice: how Predict speaks (voice, speed, language) and the hands-free "Hi Predict" switch, off.

const SETTINGS = [
  { name: "Voice", value: "Calm", Icon: Mic },
  { name: "Speed", value: "Normal", Icon: Sparkle },
  { name: "Language", value: "English", Icon: MessageSquare },
]

export default function Voice() {
  return (
    <YouPage>
      <YouCard title="Voice" description="How Predict speaks.">
        <ListGroup aria-label="Voice settings" className="gap-3">
          {SETTINGS.map(({ name, value, Icon }) => (
            <ListRow
              key={name}
              title={name}
              meta={value}
              leading={
                <IconTile>
                  <Icon aria-hidden />
                </IconTile>
              }
            />
          ))}
        </ListGroup>
        <ToggleRow title={`Say "Hi Predict"`} description="Hands-free is off until you turn it on." className="py-2" />
      </YouCard>
    </YouPage>
  )
}
