import { screen, type ScreenEntry } from "../../types"
import * as deleteWhatIsKept from "./delete-what-is-kept"
import * as parentOrGuardian from "./parent-or-guardian"
import * as whoReceivesEnd from "./who-receives-end"
import * as you from "./7-you"
import * as deleteAccount from "./8-delete-account"
import * as setToDelete from "./9-set-to-delete"
import * as signInToUndo from "./10-sign-in-to-undo"
import * as kept from "./11-kept"
import * as deleteNotConfirmed from "./delete-not-confirmed"
import * as deletePendingNoAnswer from "./delete-pending-no-answer"
import * as deleteRemovePhoneData from "./delete-remove-phone-data"
import * as deleteBookingsOpen from "./delete-bookings-open"
import * as whoReceivesYourData from "./who-receives-your-data"

export const screens: ScreenEntry[] = [
  screen("care-you-delete-what-is-kept", "1282:63583", deleteWhatIsKept),
  screen("care-you-parent-or-guardian", "1282:63669", parentOrGuardian),
  screen("care-you-who-receives-end", "1282:63760", whoReceivesEnd),
  screen("care-you-7-you", "1282:63845", you),
  screen("care-you-8-delete-account", "1282:64012", deleteAccount),
  screen("care-you-9-set-to-delete", "1282:64184", setToDelete),
  screen("care-you-10-sign-in-to-undo", "955:1722", signInToUndo),
  screen("care-you-11-kept", "1282:64265", kept),
  screen("care-you-delete-not-confirmed", "1282:64353", deleteNotConfirmed),
  screen("care-you-delete-pending-no-answer", "955:2038", deletePendingNoAnswer),
  screen("care-you-delete-remove-phone-data", "1282:64435", deleteRemovePhoneData),
  screen("care-you-delete-bookings-open", "1282:64540", deleteBookingsOpen),
  screen("care-you-who-receives-your-data", "1282:64614", whoReceivesYourData),
]
