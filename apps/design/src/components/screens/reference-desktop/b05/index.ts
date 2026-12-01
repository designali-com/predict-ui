import { desktopScreen, type ScreenEntry } from "../../types"
import * as familySilence from "./family-silence"
import * as careAndYouBookATest from "./care-and-you-book-a-test"
import * as careAndYouPay from "./care-and-you-pay"
import * as aiVoiceTabletVoice from "./ai-voice-tablet-voice"
import * as aiVoiceTabletWakeWord from "./ai-voice-tablet-wake-word"
import * as quickLogChatDay from "./quick-log-chat-day"
import * as quickLogCamera from "./quick-log-camera"
import * as familyChallenge from "./family-challenge"
import * as familyAddChild from "./family-add-child"
import * as careAndYouBooked from "./care-and-you-booked"
import * as careAndYouYouProfile from "./care-and-you-you-profile"
import * as aiVoiceTabletVoiceSettings from "./ai-voice-tablet-voice-settings"
import * as quickLogCameraMeal from "./quick-log-camera-meal"

export const screens: ScreenEntry[] = [
  desktopScreen("reference-desktop-family-silence", "903:12808", familySilence),
  desktopScreen("reference-desktop-care-and-you-book-a-test", "903:13252", careAndYouBookATest),
  desktopScreen("reference-desktop-care-and-you-pay", "903:13305", careAndYouPay),
  desktopScreen("reference-desktop-ai-voice-tablet-voice", "903:14095", aiVoiceTabletVoice),
  desktopScreen("reference-desktop-ai-voice-tablet-wake-word", "903:14140", aiVoiceTabletWakeWord),
  desktopScreen("reference-desktop-quick-log-chat-day", "903:14393", quickLogChatDay),
  desktopScreen("reference-desktop-quick-log-camera", "903:14473", quickLogCamera),
  desktopScreen("reference-desktop-family-challenge", "903:12864", familyChallenge),
  desktopScreen("reference-desktop-family-add-child", "903:12916", familyAddChild),
  desktopScreen("reference-desktop-care-and-you-booked", "903:13378", careAndYouBooked),
  desktopScreen("reference-desktop-care-and-you-you-profile", "903:13424", careAndYouYouProfile),
  desktopScreen("reference-desktop-ai-voice-tablet-voice-settings", "903:14196", aiVoiceTabletVoiceSettings),
  desktopScreen("reference-desktop-quick-log-camera-meal", "903:14518", quickLogCameraMeal),
]
