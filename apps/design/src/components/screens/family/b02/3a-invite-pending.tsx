import { Screen } from "../../screen"
import { InviteHome } from "./parts"

export const title = "3a Invite pending"

// Figma 1238:54102: the family home with Meera's open invite (sent 24 Nov, open until 24 Dec), Send again and Cancel invite.
export default function InvitePending() {
  return (
    <Screen>
      <InviteHome line="Invite sent 24 Nov, open until 24 Dec" actions={["Send again (2 left)", "Cancel invite"]} />
    </Screen>
  )
}
