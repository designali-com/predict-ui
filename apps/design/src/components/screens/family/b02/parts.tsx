import * as React from "react"

import {
  BackButton,
  BodyHero,
  PredictButton,
  DialMarker,
  Greeting,
  PersonAvatar,
  SurfaceCard,
  SurfaceCardTitle,
  VioletBackdrop,
} from "@workspace/ui/predict/app"
import { FamilyRow, RingStatus } from "@workspace/ui/predict/app/family"
import { cn } from "@workspace/ui/lib/utils"

import { APP_ASSETS } from "../../assets"
import { TodayDock } from "../../today/b01/parts"

// Shared parts of the Family batch b02 (Figma "Proposed Family"): the family
// home with people on the ring, the detail pages with a back button, the
// lavender glow cards and the centred empty states.

export const FAMILY_ASSETS = {
  man: "/app/family/b02/avatar-man.png",
  manLarge: "/app/family/b02/avatar-man-lg.png",
  meera: "/app/family/b02/avatar-meera.png",
  meeraLarge: "/app/family/b02/avatar-meera-lg.png",
  meeraPhoto: "/app/family/b02/photo-meera.png",
  meeraPhotoLarge: "/app/family/b02/photo-meera-57.png",
  rohanPhoto: "/app/family/b02/photo-rohan.png",
} as const

/* ------------------------------------------------------------------------ */
/* Ring                                                                     */
/* ------------------------------------------------------------------------ */

/**
 * A face on the ring. `center` is the person in focus on a lavender disc,
 * `side` the others on white discs with a hairline.
 */
export function RingFace({
  step,
  name,
  src,
  variant = "side",
  size = 48,
  imageSize = 40,
}: {
  step: number
  name: string
  src: string
  variant?: "center" | "side"
  size?: number
  imageSize?: number
}) {
  return (
    <DialMarker
      step={step}
      tilt={false}
      className={cn(
        "flex items-center justify-center rounded-full",
        variant === "center" ? "bg-lavender" : "border border-[#e2e2e2] bg-background dark:border-white/15"
      )}
      style={{ width: size, height: size }}
    >
      <img
        src={src}
        alt={name}
        width={imageSize}
        height={imageSize}
        className="rounded-full"
        style={{ width: imageSize, height: imageSize }}
        draggable={false}
      />
    </DialMarker>
  )
}

/** Rohan's family on the ring: Suresh in the middle, Meera either side. */
export function RohanRing() {
  return (
    <>
      <RingFace step={-1.25} name="Meera" src={FAMILY_ASSETS.meera} />
      <RingFace step={0} name="Suresh" src={FAMILY_ASSETS.man} variant="center" />
      <RingFace step={1.25} name="Meera" src={FAMILY_ASSETS.meera} />
    </>
  )
}

/** The headline under the top of the ring, 145px wide as in Figma. */
export function FamilyRingStatus({ title, description }: { title: string; description: string }) {
  return (
    <RingStatus
      className="absolute top-[233px] left-1/2 z-10 -translate-x-1/2"
      title={<span className="mx-auto block w-[170px]">{title}</span>}
      description={description}
    />
  )
}

/* ------------------------------------------------------------------------ */
/* Pages                                                                    */
/* ------------------------------------------------------------------------ */

/** The family home: greeting, the ring (optional), cards from `cardsTop`, the dock. */
export function FamilyHome({
  name = "Rohan",
  avatarSrc = APP_ASSETS.avatarRohan,
  ring,
  status,
  cardsTop,
  children,
}: {
  name?: string
  avatarSrc?: string
  /** Faces on the ring; leave out for a page without the ring. */
  ring?: React.ReactNode
  status?: React.ReactNode
  cardsTop: number
  children: React.ReactNode
}) {
  return (
    <>
      {ring ? (
        <BodyHero dial={ring} notch={false}>
          {status}
        </BodyHero>
      ) : null}
      <Greeting name={name} avatarSrc={avatarSrc} />
      <div
        className="absolute left-1/2 z-10 flex w-[346px] -translate-x-1/2 flex-col gap-4"
        style={{ top: cardsTop }}
      >
        {children}
      </div>
      <VioletBackdrop variant="fade" className="z-30" />
      <TodayDock menuOpen />
    </>
  )
}

/** A page inside Family: back button (and a strip), Rohan's photo, content from `top`. */
export function FamilyPage({
  strip,
  top = 139,
  children,
}: {
  /** The lavender note beside the back button. */
  strip?: React.ReactNode
  top?: number
  children: React.ReactNode
}) {
  return (
    <>
      <div className="absolute inset-0 overflow-y-auto [scrollbar-width:none]">
        <div className="flex flex-col items-center gap-4 pb-[120px]" style={{ paddingTop: top }}>
          {children}
        </div>
      </div>
      <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-between bg-linear-to-b from-background via-background/90 to-transparent px-[37px] pt-[51px] pb-3">
        <div className="mt-2 flex items-center gap-[29px]">
          <BackButton className="size-11" />
          {strip}
        </div>
        <PersonAvatar name="Rohan" src={APP_ASSETS.avatarRohan} size="lg" ring />
      </div>
      <VioletBackdrop variant="fade" className="z-30" />
      <TodayDock menuOpen />
    </>
  )
}

/* ------------------------------------------------------------------------ */
/* Cards                                                                    */
/* ------------------------------------------------------------------------ */

/** Lavender glow card, 346px wide with 32px corners. */
export function FamilyCard({ className, ...props }: React.ComponentProps<typeof SurfaceCard>) {
  return (
    <SurfaceCard
      tone="glow"
      padding="lg"
      className={cn("w-[346px] shrink-0 gap-3 rounded-[32px]", className)}
      {...props}
    />
  )
}

export function FamilyCardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return <SurfaceCardTitle className={cn("w-full leading-[1.3]", className)} {...props} />
}

export function FamilyCardText({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("w-full text-[15px] leading-[1.3] text-subtle", className)} {...props} />
}

/** A row without a chevron: "Steps and activity · Today, 9:02 am". */
export function InfoRow({ title, status }: { title: string; status: string }) {
  return (
    <div role="listitem" className="flex h-[54px] w-full items-center gap-3 py-3">
      <span className="min-w-0 flex-1 text-base text-foreground">{title}</span>
      <span className="shrink-0 text-[15px] whitespace-nowrap text-subtle">{status}</span>
    </div>
  )
}

/** Photo, name and a grey line at the top of a person card. */
export function PersonHeader({
  name,
  src,
  line,
  size = 48,
}: {
  name: string
  src: string
  line: string
  size?: number
}) {
  return (
    <div className="flex w-full items-center gap-3.5">
      <img
        src={src}
        alt=""
        width={size}
        height={size}
        className="shrink-0 rounded-full"
        style={{ width: size, height: size }}
        draggable={false}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <h3 className="text-[21px] leading-[1.3] text-foreground">{name}</h3>
        <p className="text-[15px] leading-[1.3] text-subtle">{line}</p>
      </div>
    </div>
  )
}

/** Two buttons side by side in a card. */
export function CardButtons({ children }: { children: React.ReactNode }) {
  return <div className="grid w-full grid-cols-2 gap-2.5">{children}</div>
}

/** Classes that bring the lavender PredictButton to the 15px of the cards. */
export const cardButtonText = "text-[15px] leading-5"

/* ------------------------------------------------------------------------ */
/* Invite                                                                   */
/* ------------------------------------------------------------------------ */

/** Rohan's family home with Meera's invite card on top (3a pending, 3b closed). */
export function InviteHome({ line, actions }: { line: string; actions: [string, string] }) {
  return (
    <FamilyHome
      ring={<RohanRing />}
      status={<FamilyRingStatus title="No one has asked for help" description="Last heard: Suresh, today" />}
      cardsTop={333}
    >
      <FamilyCard>
        <PersonHeader name="Meera" src={FAMILY_ASSETS.meeraPhoto} line={line} />
        <CardButtons>
          {actions.map((label) => (
            <PredictButton key={label} variant="accent" block className={cardButtonText}>
              {label}
            </PredictButton>
          ))}
        </CardButtons>
      </FamilyCard>
      <FamilyCard>
        <div role="list" className="flex w-full flex-col gap-3">
          <FamilyRow title="Suresh" status="Steps, today" />
          <FamilyRow title="Priya" status="Nothing shared yet" />
        </div>
        <PredictButton block>Invite someone</PredictButton>
      </FamilyCard>
    </FamilyHome>
  )
}
