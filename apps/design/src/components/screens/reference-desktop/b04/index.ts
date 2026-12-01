import { desktopScreen, type ScreenEntry } from "../../types"
import * as plansModes from "./plans-modes"
import * as familyFamily from "./family-family"
import * as familyInvite from "./family-invite"
import * as aiHome from "./ai-voice-tablet-ai-home"
import * as askCard from "./ai-voice-tablet-ask-card"
import * as familyCustomSharing from "./family-custom-sharing"
import * as familyPerson from "./family-person"
import * as careTeam from "./care-and-you-care-team"
import * as bookAVisit from "./care-and-you-book-a-visit"
import * as sources from "./ai-voice-tablet-sources"
import * as refusal from "./ai-voice-tablet-refusal"
import * as quickLogChat from "./quick-log-chat"
import * as quickLogChatConfirm from "./quick-log-chat-confirm"
import * as familyTrail from "./family-trail"

export const screens: ScreenEntry[] = [
  desktopScreen("reference-desktop-plans-modes", "903:12392", plansModes),
  desktopScreen("reference-desktop-family-family", "903:12476", familyFamily),
  desktopScreen("reference-desktop-family-invite", "903:12565", familyInvite),
  desktopScreen("reference-desktop-ai-voice-tablet-ai-home", "903:13869", aiHome),
  desktopScreen("reference-desktop-ai-voice-tablet-ask-card", "903:13937", askCard),
  desktopScreen("reference-desktop-family-custom-sharing", "903:12618", familyCustomSharing),
  desktopScreen("reference-desktop-family-person", "903:12686", familyPerson),
  desktopScreen("reference-desktop-care-and-you-care-team", "903:13115", careTeam),
  desktopScreen("reference-desktop-care-and-you-book-a-visit", "903:13195", bookAVisit),
  desktopScreen("reference-desktop-ai-voice-tablet-sources", "903:13988", sources),
  desktopScreen("reference-desktop-ai-voice-tablet-refusal", "903:14050", refusal),
  desktopScreen("reference-desktop-quick-log-chat", "903:14271", quickLogChat),
  desktopScreen("reference-desktop-quick-log-chat-confirm", "903:14339", quickLogChatConfirm),
  desktopScreen("reference-desktop-family-trail", "903:12757", familyTrail),
]
