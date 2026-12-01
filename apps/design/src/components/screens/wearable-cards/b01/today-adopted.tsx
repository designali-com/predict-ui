import { cn } from "@workspace/ui/lib/utils"
import { AppDock } from "@workspace/ui/predict/app/app-dock"
import { BodyFigure, BodyHero, DialDay, Greeting } from "@workspace/ui/predict/app/body-hero"
import { PersonAvatar } from "@workspace/ui/predict/app/person-avatar"
import { WearableTodayTile } from "@workspace/ui/predict/health/wearable-today-tile"
import { WearableTodayWide } from "@workspace/ui/predict/health/wearable-today-wide"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"

export const title = "Today, adopted"

// Figma 1039:4193: Today with the wearable cards adopted. Over the body and the
// week ring, a glass column holds Last night (five measures against their
// usual), the Steps and Blood pressure tiles, and the Family card.

const WEEK = ["S", "M", "T", "W", "T", "F", "S"]
const TODAY_INDEX = 3

function WeekDial() {
  return (
    <>
      {WEEK.map((label, index) => {
        const step = index - TODAY_INDEX
        const isToday = step === 0
        return (
          <DialDay
            key={index}
            step={step}
            label={label}
            aria-label={isToday ? "Today, Wednesday" : undefined}
            className={cn(isToday && "size-8 border-transparent bg-lavender text-[11px] opacity-100")}
          />
        )
      })}
    </>
  )
}

/** Meera's photo, cropped as in Figma. */
function MeeraAvatar() {
  return (
    <span className="relative size-[60px] shrink-0 overflow-hidden rounded-full bg-lavender">
      <img
        src="/app/wearable-cards/b01/avatar-meera.png"
        alt="Meera"
        className="absolute top-[-2.49%] left-[-122.42%] h-[172.4%] w-[254.62%] max-w-none"
        draggable={false}
      />
    </span>
  )
}

function FamilyCard() {
  return (
    <button
      type="button"
      className="flex h-[104px] w-[362px] shrink-0 items-center justify-between rounded-[40px] bg-background pr-[21px] pl-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
    >
      <span className="flex flex-col gap-2.5 self-start pt-5">
        <span className="text-xl leading-none text-foreground">Family</span>
        <span className="text-sm leading-[1.2] text-foreground">
          Meera
          <br />
          Said how they feel, 8:10 am
        </span>
      </span>
      <span className="flex -space-x-5" aria-label="Rohan, Meera and 1 more">
        <PersonAvatar name="Rohan" src={APP_ASSETS.avatarRohan} size="lg" />
        <MeeraAvatar />
        <span className="flex size-[60px] items-center justify-center rounded-full bg-lavender text-xl text-foreground">
          +1
        </span>
      </span>
    </button>
  )
}

export default function TodayAdopted() {
  return (
    <Screen>
      <BodyHero dial={<WeekDial />} notch={false}>
        <BodyFigure src={APP_ASSETS.body} style={{ top: 240 }} />
      </BodyHero>
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-438px] left-[-95px] -z-10 size-[593px] rounded-full bg-brand blur-[100px]"
      />
      <Greeting name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} />
      <div className="absolute top-[129px] left-2.5 z-10 flex w-[382px] flex-col gap-2.5 rounded-[48px] bg-lavender/20 p-2.5 shadow-surface backdrop-blur-[6px]">
        <WearableTodayWide className="shrink-0" />
        <div className="flex gap-2.5">
          <WearableTodayTile tile="steps" title="Steps" />
          <WearableTodayTile tile="blood-pressure" />
        </div>
        <FamilyCard />
      </div>
      <AppDock active="today" />
    </Screen>
  )
}
