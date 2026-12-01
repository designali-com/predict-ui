import { screen, type ScreenEntry } from "../../types"
import * as whoLooked from "./w2-who-looked"
import * as nobodyHereYet from "./1a-nobody-here-yet"
import * as listDidNotLoad from "./1b-list-did-not-load"
import * as invitePending from "./3a-invite-pending"
import * as inviteClosed from "./3b-invite-closed"
import * as declinedMeerasPhone from "./4a-declined-meeras-phone"
import * as wrongNumber from "./4b-wrong-number"
import * as nothingSharedYet from "./7a-nothing-shared-yet"
import * as whatYouShare from "./7b-what-you-share"
import * as whatMeeraSees from "./7c-what-meera-sees"
import * as quietHours from "./7d-quiet-hours"

export const screens: ScreenEntry[] = [
  screen("family-w2-who-looked", "1238:53810", whoLooked),
  screen("family-1a-nobody-here-yet", "976:7410", nobodyHereYet),
  screen("family-1b-list-did-not-load", "1238:54007", listDidNotLoad),
  screen("family-3a-invite-pending", "1238:54102", invitePending),
  screen("family-3b-invite-closed", "1238:54217", inviteClosed),
  screen("family-4a-declined-meeras-phone", "976:7858", declinedMeerasPhone),
  screen("family-4b-wrong-number", "976:7916", wrongNumber),
  screen("family-7a-nothing-shared-yet", "1238:54397", nothingSharedYet),
  screen("family-7b-what-you-share", "976:8052", whatYouShare),
  screen("family-7c-what-meera-sees", "1243:54565", whatMeeraSees),
  screen("family-7d-quiet-hours", "1243:54674", quietHours),
]
