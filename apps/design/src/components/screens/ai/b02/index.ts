import { screen, type ScreenEntry } from "../../types"
import * as voiceNoSpeech from "./voice-in-the-field-no-speech"
import * as voiceMicOff from "./voice-in-the-field-microphone-off"
import * as voiceInYou from "./voice-in-you-destination"
import * as refusal from "./refusal"
import * as agreeToMessages from "./agree-to-messages"
import * as askTheDoctor from "./ask-the-doctor"
import * as sentToTheDoctor from "./sent-to-the-doctor"
import * as drMehtaReplied from "./dr-mehta-replied"
import * as refusalNoDoctor from "./refusal-no-doctor-yet-assumed"
import * as worryingAnswer from "./worrying-answer-assumed"

export const screens: ScreenEntry[] = [
  screen("ai-voice-in-the-field-no-speech", "1222:48982", voiceNoSpeech),
  screen("ai-voice-in-the-field-microphone-off", "1222:49107", voiceMicOff),
  screen("ai-voice-in-you-destination", "1222:49227", voiceInYou),
  screen("ai-refusal", "1222:49474", refusal),
  screen("ai-agree-to-messages", "1228:50099", agreeToMessages),
  screen("ai-ask-the-doctor", "1228:50253", askTheDoctor),
  screen("ai-sent-to-the-doctor", "1228:50380", sentToTheDoctor),
  screen("ai-dr-mehta-replied", "1228:50500", drMehtaReplied),
  screen("ai-refusal-no-doctor-yet-assumed", "1228:50615", refusalNoDoctor),
  screen("ai-worrying-answer-assumed", "1228:50742", worryingAnswer),
]
