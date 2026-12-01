import { screen, type ScreenEntry } from "../../types"
import * as iphone196 from "./iphone-18-pro-196-2"
import * as iphone197 from "./iphone-18-pro-197-2"
import * as iphone173 from "./iphone-18-pro-173-2"
import * as iphone174 from "./iphone-18-pro-174-2"
import * as iphone175 from "./iphone-18-pro-175-3"
import * as iphone176 from "./iphone-18-pro-176-3"
import * as voice from "./ai-voice-tablet-voice"
import * as wakeWord from "./ai-voice-tablet-wake-word"
import * as quickLogChat from "./quick-log-chat"
import * as quickLogChatConfirm from "./quick-log-chat-confirm"
import * as quickLogChatDay from "./quick-log-chat-day"
import * as quickLogCamera from "./quick-log-camera"
import * as quickLogCameraMeal from "./quick-log-camera-meal"

export const screens: ScreenEntry[] = [
  screen("reference-phone-iphone-18-pro-196-2", "906:25327", iphone196),
  screen("reference-phone-iphone-18-pro-197-2", "906:25423", iphone197),
  screen("reference-phone-iphone-18-pro-173-2", "932:2357", iphone173),
  screen("reference-phone-iphone-18-pro-174-2", "932:2431", iphone174),
  screen("reference-phone-iphone-18-pro-175-3", "932:2523", iphone175),
  screen("reference-phone-iphone-18-pro-176-3", "932:2621", iphone176),
  screen("reference-phone-ai-voice-tablet-voice", "903:5059", voice),
  screen("reference-phone-ai-voice-tablet-wake-word", "903:5071", wakeWord),
  screen("reference-phone-quick-log-chat", "903:5142", quickLogChat),
  screen("reference-phone-quick-log-chat-confirm", "903:5177", quickLogChatConfirm),
  screen("reference-phone-quick-log-chat-day", "903:5197", quickLogChatDay),
  screen("reference-phone-quick-log-camera", "903:5247", quickLogCamera),
  screen("reference-phone-quick-log-camera-meal", "903:5259", quickLogCameraMeal),
]
