import { screen, type ScreenEntry } from "../../types"
import * as familyHome from "./1-family-home"
import * as invite from "./2-invite"
import * as inviteSent from "./3-invite-sent"
import * as inviteReceived from "./4-invite-received-meeras-phone"
import * as chooseWhatToShare from "./5-choose-what-to-share-meeras-phone"
import * as joined from "./6-joined-meeras-phone"
import * as meera from "./7-meera"
import * as message from "./8-message"
import * as sent from "./9-sent"
import * as r3 from "./r3"
import * as theOtherSide from "./the-other-side-meeras-phone"

export const screens: ScreenEntry[] = [
  screen("family-1-family-home", "976:5112", familyHome),
  screen("family-2-invite", "976:5327", invite),
  screen("family-3-invite-sent", "976:5384", inviteSent),
  screen("family-4-invite-received-meeras-phone", "976:5442", inviteReceived),
  screen("family-5-choose-what-to-share-meeras-phone", "976:5498", chooseWhatToShare),
  screen("family-6-joined-meeras-phone", "976:5649", joined),
  screen("family-7-meera", "1238:52893", meera),
  screen("family-8-message", "1238:53117", message),
  screen("family-9-sent", "1238:53272", sent),
  screen("family-r3", "1238:53438", r3),
  screen("family-the-other-side-meeras-phone", "1238:53627", theOtherSide),
]
