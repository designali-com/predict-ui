import { screen, type ScreenEntry } from "../../types"
import * as whoReceivesScrolled from "./who-receives-scrolled"
import * as devices from "./devices"
import * as deviceNotSyncing from "./device-not-syncing"
import * as remindersAndAlerts from "./reminders-and-alerts"
import * as remindersPhoneBlocksThem from "./reminders-phone-blocks-them"
import * as consent from "./consent"
import * as consentWhatEachOneMeans from "./consent-what-each-one-means"
import * as accessLog from "./access-log"
import * as exportScreen from "./export"
import * as exportSaved from "./export-saved"
import * as voice from "./voice"
import * as help from "./help"
import * as privacyNotice from "./privacy-notice"

export const screens: ScreenEntry[] = [
  screen("care-you-who-receives-scrolled", "1282:64712", whoReceivesScrolled),
  screen("care-you-devices", "1282:66089", devices),
  screen("care-you-device-not-syncing", "1282:65955", deviceNotSyncing),
  screen("care-you-reminders-and-alerts", "1282:65831", remindersAndAlerts),
  screen("care-you-reminders-phone-blocks-them", "1282:65715", remindersPhoneBlocksThem),
  screen("care-you-consent", "1282:65604", consent),
  screen("care-you-consent-what-each-one-means", "1282:65511", consentWhatEachOneMeans),
  screen("care-you-access-log", "1282:65409", accessLog),
  screen("care-you-export", "1282:65292", exportScreen),
  screen("care-you-export-saved", "1282:65202", exportSaved),
  screen("care-you-voice", "1282:65087", voice),
  screen("care-you-help", "1282:64982", help),
  screen("care-you-privacy-notice", "1282:64911", privacyNotice),
]
