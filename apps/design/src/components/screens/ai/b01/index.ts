import { screen, type ScreenEntry } from "../../types"
import * as aiHome from "./1-ai-home"
import * as answer from "./2-answer"
import * as sourcesOpen from "./3-sources-open"
import * as logFromTheChat from "./4-log-from-the-chat"
import * as askedFromTwin from "./asked-from-twin"
import * as askedFromAMetric from "./asked-from-a-metric"
import * as voiceListening from "./voice-page-listening"
import * as voiceAnswering from "./voice-page-answering"
import * as voiceNoSpeech from "./voice-page-no-speech-heard"
import * as voiceInTheField from "./voice-in-the-field-listening"

export const screens: ScreenEntry[] = [
  screen("ai-1-ai-home", "968:2828", aiHome),
  screen("ai-2-answer", "968:2944", answer),
  screen("ai-3-sources-open", "968:3090", sourcesOpen),
  screen("ai-4-log-from-the-chat", "1222:48052", logFromTheChat),
  screen("ai-asked-from-twin", "1222:48202", askedFromTwin),
  screen("ai-asked-from-a-metric", "1222:48395", askedFromAMetric),
  screen("ai-voice-page-listening", "968:3587", voiceListening),
  screen("ai-voice-page-answering", "1222:48577", voiceAnswering),
  screen("ai-voice-page-no-speech-heard", "1222:48684", voiceNoSpeech),
  screen("ai-voice-in-the-field-listening", "1222:48799", voiceInTheField),
]
