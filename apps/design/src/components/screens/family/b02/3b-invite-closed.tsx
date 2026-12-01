import { Screen } from "../../screen"
import { InviteHome } from "./parts"

export const title = "3b Invite closed"

// Figma 1238:54217: the family home after Meera's invite closed, with Invite again and Remove.
export default function InviteClosed() {
  return (
    <Screen>
      <InviteHome line="This invite has closed" actions={["Invite again", "Remove"]} />
    </Screen>
  )
}
