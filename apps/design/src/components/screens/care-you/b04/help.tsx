import { FileText, MessageSquare, Shield, User } from "lucide-react"

import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"

import { YouCard, YouPage } from "./parts"

export const title = "Help"

// Figma 1282:64982: Help: emergency line, message Dr. Mehta, privacy notice, grievance contact and About Predict.

const LINKS = [
  { name: "Message Dr. Mehta", Icon: MessageSquare },
  { name: "Privacy notice", Icon: FileText },
  { name: "Grievance contact", lines: ["Founder, Predict", "name@example.com"], Icon: User },
  { name: "About Predict", Icon: Shield },
]

export default function Help() {
  return (
    <YouPage>
      <YouCard title="Help" description="If this is an emergency, call 112.">
        <ListGroup aria-label="Help" className="gap-3">
          {LINKS.map(({ name, lines, Icon }) => (
            <ListRow
              key={name}
              title={name}
              description={lines}
              leading={
                <IconTile>
                  <Icon aria-hidden />
                </IconTile>
              }
            />
          ))}
        </ListGroup>
      </YouCard>
    </YouPage>
  )
}
