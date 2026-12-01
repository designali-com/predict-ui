import { screen, type ScreenEntry } from "../../types"
import * as needHelp from "./need-help"
import * as iFeelUnwell from "./i-feel-unwell"
import * as iMissedADose from "./i-missed-a-dose"
import * as trialRunning from "./trial-running"
import * as pauseOrStop from "./pause-or-stop"
import * as trialPaused from "./trial-paused"
import * as stoppedEarly from "./stopped-early"
import * as resultBeyondNormal from "./result-beyond-normal"
import * as resultNoClearChange from "./result-no-clear-change"
import * as resultNotEnoughData from "./result-not-enough-data"
import * as share from "./share"
import * as keepWithUndo from "./keep-with-undo"
import * as ifJudgedByABloodTest from "./if-judged-by-a-blood-test"

export const screens: ScreenEntry[] = [
  screen("plans-need-help", "1278:59436", needHelp),
  screen("plans-i-feel-unwell", "1278:59577", iFeelUnwell),
  screen("plans-i-missed-a-dose", "1278:59678", iMissedADose),
  screen("plans-trial-running", "1278:59765", trialRunning),
  screen("plans-pause-or-stop", "1278:59905", pauseOrStop),
  screen("plans-trial-paused", "1278:60026", trialPaused),
  screen("plans-stopped-early", "1278:60117", stoppedEarly),
  screen("plans-result-beyond-normal", "1278:60197", resultBeyondNormal),
  screen("plans-result-no-clear-change", "1278:60292", resultNoClearChange),
  screen("plans-result-not-enough-data", "1278:60401", resultNotEnoughData),
  screen("plans-share", "1278:60496", share),
  screen("plans-keep-with-undo", "1280:60615", keepWithUndo),
  screen("plans-if-judged-by-a-blood-test", "1280:60745", ifJudgedByABloodTest),
]
