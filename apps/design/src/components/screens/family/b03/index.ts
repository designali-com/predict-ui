import { screen, type ScreenEntry } from "../../types"
import * as messageNotSent from "./8a-message-not-sent"
import * as relativesReport from "./a-relatives-report"
import * as w3Pause from "./w3-pause"
import * as w4Paused from "./w4-paused"
import * as familyChallenge from "./family-challenge-opens-from-1-family-home"
import * as c2Progress from "./c2-progress"
import * as c3Left from "./c3-left"
import * as c4WeekComplete from "./c4-week-complete"
import * as c5Places from "./c5-places-opt-in-needs-d282"
import * as sharingNotice from "./sharing-notice"
import * as guardianRequest from "./guardian-request"
import * as sharingTwoThings from "./7e-sharing-two-things"

export const screens: ScreenEntry[] = [
  screen("family-8a-message-not-sent", "1243:54862", messageNotSent),
  screen("family-a-relatives-report", "1243:55037", relativesReport),
  screen("family-w3-pause", "1243:55107", w3Pause),
  screen("family-w4-paused", "1243:55263", w4Paused),
  screen("family-family-challenge-opens-from-1-family-home", "1248:55374", familyChallenge),
  screen("family-c2-progress", "1248:55462", c2Progress),
  screen("family-c3-left", "1248:55561", c3Left),
  screen("family-c4-week-complete", "1248:56028", c4WeekComplete),
  screen("family-c5-places-opt-in-needs-d282", "1248:56112", c5Places),
  screen("family-sharing-notice", "1248:56223", sharingNotice),
  screen("family-guardian-request", "992:1634", guardianRequest),
  screen("family-7e-sharing-two-things", "1248:56378", sharingTwoThings),
]
