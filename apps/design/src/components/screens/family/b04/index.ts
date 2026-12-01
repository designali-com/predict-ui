import { screen, type ScreenEntry } from "../../types"
import * as stopSharingAndLeave from "./stop-sharing-and-leave"
import * as leaveThisFamily from "./7g-leave-this-family"
import * as youLeft from "./7h-you-left"
import * as reportOffered from "./r2-report-offered-meeras-phone"
import * as helloThatCanBeAnswered from "./a-hello-that-can-be-answered"
import * as helloBack from "./h2-hello-back-rohans-phone"
import * as urgentAlertNotification from "./urgent-alert-opens-from-a-notification"
import * as urgentAlertReading from "./a2-urgent-alert-reading-is-an-example"
import * as noReadingShared from "./a3-no-reading-shared"
import * as noReplyAlert from "./no-reply-alert-asked-after-6-joined"
import * as itIsOn from "./n2-it-is-on-meeras-phone"

export const screens: ScreenEntry[] = [
  screen("family-stop-sharing-and-leave", "1248:56504", stopSharingAndLeave),
  screen("family-7g-leave-this-family", "1248:56632", leaveThisFamily),
  screen("family-7h-you-left", "977:3287", youLeft),
  screen("family-r2-report-offered-meeras-phone", "992:1826", reportOffered),
  screen("family-a-hello-that-can-be-answered", "1009:7922", helloThatCanBeAnswered),
  screen("family-h2-hello-back-rohans-phone", "1248:56867", helloBack),
  screen("family-urgent-alert-opens-from-a-notification", "977:3345", urgentAlertNotification),
  screen("family-a2-urgent-alert-reading-is-an-example", "1248:57008", urgentAlertReading),
  screen("family-a3-no-reading-shared", "1248:57119", noReadingShared),
  screen("family-no-reply-alert-asked-after-6-joined", "977:3688", noReplyAlert),
  screen("family-n2-it-is-on-meeras-phone", "977:3748", itIsOn),
]
