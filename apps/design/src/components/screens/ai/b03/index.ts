import { screen, type ScreenEntry } from "../../types"
import * as urgentWordsAssumed from "./urgent-words-assumed"
import * as firstRun from "./first-run"
import * as consentInTheThread from "./consent-in-the-thread"
import * as readingYourRecord from "./reading-your-record"
import * as answerFailed from "./answer-failed"
import * as noConnection from "./no-connection"
import * as pastChats from "./past-chats"
import * as openQuestionAnswered from "./open-question-answered"
import * as answeredAgain from "./answered-again"
import * as proposedAiAnsweredAgain from "./proposed-ai-answered-again"

export const screens: ScreenEntry[] = [
  screen("ai-urgent-words-assumed", "1228:50893", urgentWordsAssumed),
  screen("ai-first-run", "1228:51021", firstRun),
  screen("ai-consent-in-the-thread", "1228:51225", consentInTheThread),
  screen("ai-reading-your-record", "1228:51497", readingYourRecord),
  screen("ai-answer-failed", "1228:51626", answerFailed),
  screen("ai-no-connection", "1228:51741", noConnection),
  screen("ai-past-chats", "1228:51853", pastChats),
  screen("ai-open-question-answered", "1228:51998", openQuestionAnswered),
  screen("ai-answered-again", "1228:52104", answeredAgain),
  screen("ai-proposed-ai-answered-again", "1009:3489", proposedAiAnsweredAgain),
]
