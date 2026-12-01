import { screen, type ScreenEntry } from "../../types"
import * as glp1NotPrescribed from "./glp-1-not-prescribed"
import * as predict from "./predict"
import * as modesNamesAssumed from "./modes-names-assumed"
import * as stateNoPlansYet from "./state-no-plans-yet"
import * as stateCouldNotRefresh from "./state-could-not-refresh"
import * as chooseWhatToTry from "./choose-what-to-try"
import * as aDoctorChangesAPlan from "./a-doctor-changes-a-plan"
import * as planSetByADoctor from "./plan-set-by-a-doctor"
import * as planControls from "./plan-controls"
import * as exerciseProgramme from "./exercise-programme"
import * as paused from "./paused"
import * as endedWithUndo from "./ended-with-undo"
import * as glp1ThisWeek from "./glp-1-this-week"

export const screens: ScreenEntry[] = [
  screen("plans-glp-1-not-prescribed", "1278:57753", glp1NotPrescribed),
  screen("plans-predict", "1278:57856", predict),
  screen("plans-modes-names-assumed", "1278:57950", modesNamesAssumed),
  screen("plans-state-no-plans-yet", "1278:58070", stateNoPlansYet),
  screen("plans-state-could-not-refresh", "1278:58180", stateCouldNotRefresh),
  screen("plans-choose-what-to-try", "1278:58310", chooseWhatToTry),
  screen("plans-a-doctor-changes-a-plan", "1278:58469", aDoctorChangesAPlan),
  screen("plans-plan-set-by-a-doctor", "1278:58592", planSetByADoctor),
  screen("plans-plan-controls", "1278:58746", planControls),
  screen("plans-exercise-programme", "1278:58883", exerciseProgramme),
  screen("plans-paused", "1278:59003", paused),
  screen("plans-ended-with-undo", "1278:59097", endedWithUndo),
  screen("plans-glp-1-this-week", "1278:59240", glp1ThisWeek),
]
