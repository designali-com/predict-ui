import { screen, type ScreenEntry } from "../../types"
import * as wearableTemperatureBodyTemperatureMouthArmp from "./wearable-temperature-body-temperature-mouth-armp"
import * as urgentMayNeedCareNow from "./urgent-may-need-care-now"
import * as bodyOverview from "./body-overview"
import * as bodyAreaHeartAndVessels from "./body-area-heart-and-vessels"
import * as addTemperatureReading from "./add-temperature-reading"
import * as bodyAllClear from "./body-all-clear"
import * as dxaOverviewReserved from "./dxa-overview-reserved"
import * as dxaBodyFatReserved from "./dxa-body-fat-reserved"
import * as aiHomeAskPredictChat from "./ai-home-ask-predict-chat"
import * as suggestedQuestionsAskCard from "./suggested-questions-ask-card"
import * as dxaLeanMassReserved from "./dxa-lean-mass-reserved"
import * as answerSources from "./answer-sources"
import * as voiceListening from "./voice-listening"
import * as iphone18Pro1892 from "./iphone-18-pro-189-2"

export const screens: ScreenEntry[] = [
  screen("app-map-wearable-temperature-body-temperature-mouth-armp", "915:3463", wearableTemperatureBodyTemperatureMouthArmp),
  screen("app-map-urgent-may-need-care-now", "915:1571", urgentMayNeedCareNow),
  screen("app-map-body-overview", "917:1635", bodyOverview),
  screen("app-map-body-area-heart-and-vessels", "917:1673", bodyAreaHeartAndVessels),
  screen("app-map-add-temperature-reading", "915:3534", addTemperatureReading),
  screen("app-map-body-all-clear", "917:1720", bodyAllClear),
  screen("app-map-dxa-overview-reserved", "915:10260", dxaOverviewReserved),
  screen("app-map-dxa-body-fat-reserved", "915:10297", dxaBodyFatReserved),
  screen("app-map-ai-home-ask-predict-chat", "915:3074", aiHomeAskPredictChat),
  screen("app-map-suggested-questions-ask-card", "915:3112", suggestedQuestionsAskCard),
  screen("app-map-dxa-lean-mass-reserved", "915:10377", dxaLeanMassReserved),
  screen("app-map-answer-sources", "915:3139", answerSources),
  screen("app-map-voice-listening", "915:3199", voiceListening),
  screen("app-map-iphone-18-pro-189-2", "917:1745", iphone18Pro1892),
]
