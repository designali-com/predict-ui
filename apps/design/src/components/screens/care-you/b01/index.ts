import { screen, type ScreenEntry } from "../../types"
import * as careTeam from "./1-care-team"
import * as bookSheet from "./2-book-sheet"
import * as paymentPage from "./3-payment-page"
import * as booked from "./4-booked"
import * as beforeAVisit from "./5-before-a-visit"
import * as shared from "./6-shared"
import * as afterYourVisit from "./after-your-visit"
import * as careTeamNobody from "./care-team-with-nobody-yet"
import * as messageADoctor from "./message-a-doctor"
import * as messageADoctor2 from "./message-a-doctor-2"
import * as messageNotSent from "./message-a-doctor-not-sent"
import * as bookSheetNoFreeTimes from "./book-sheet-no-free-times"

export const screens: ScreenEntry[] = [
  screen("care-you-1-care-team", "1281:60830", careTeam),
  screen("care-you-2-book-sheet", "1281:60999", bookSheet),
  screen("care-you-3-payment-page", "1281:61121", paymentPage),
  screen("care-you-4-booked", "1281:61258", booked),
  screen("care-you-5-before-a-visit", "1281:61408", beforeAVisit),
  screen("care-you-6-shared", "1281:61516", shared),
  screen("care-you-after-your-visit", "1281:61603", afterYourVisit),
  screen("care-you-care-team-with-nobody-yet", "1281:61702", careTeamNobody),
  screen("care-you-message-a-doctor", "1281:61794", messageADoctor),
  screen("care-you-message-a-doctor-2", "1282:61887", messageADoctor2),
  screen("care-you-message-a-doctor-not-sent", "1282:61980", messageNotSent),
  screen("care-you-book-sheet-no-free-times", "1282:62152", bookSheetNoFreeTimes),
]
