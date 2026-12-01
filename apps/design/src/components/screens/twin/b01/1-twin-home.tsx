import { AppChip, AppDock, Greeting, VioletBackdrop } from "@workspace/ui/predict/app"
import { BioClock } from "@workspace/ui/predict/bio-clock"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"
import { CardHeader, OpenButton, SystemLine, TwinCard } from "./parts"

export const title = "1 Twin home"

// Figma 955:1024: the Twin home. The age clock (38 of 44, 7 years under, 76.8%),
// "3.6 years younger than your calendar age", the ageing pace, and the systems
// card with one marker above and one waiting for a unit.
export default function TwinHome() {
  return (
    <Screen>
      <div className="absolute inset-0 overflow-y-auto [scrollbar-width:none]">
        <Greeting name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} />
        <div className="flex flex-col items-center pb-[130px]">
          <BioClock
            bioAge={38}
            chronologicalAge={44}
            yearsValue="-7 years"
            value="76.8%"
            size={285}
            className="mt-[3px] text-foreground"
          />
          <p className="mt-6 w-[270px] text-center text-xl leading-[1.25] text-foreground">
            3.6 years younger than your calendar age
          </p>
          <AppChip className="mt-5 px-3.5 text-xs font-normal text-foreground">0.87× ageing pace</AppChip>
          <TwinCard className="mt-7">
            <CardHeader
              title="Your systems"
              detail="1 above, 1 waiting"
              tone="brand"
              icon={<OpenButton label="Open your systems" />}
            />
            <SystemLine name="Heart and blood vessels" detail="1 above" />
            <SystemLine name="Vitamins and minerals" detail="1 waiting for a unit" />
          </TwinCard>
        </div>
      </div>
      <VioletBackdrop variant="fade" className="z-30" />
      <AppDock active="twin" />
    </Screen>
  )
}
