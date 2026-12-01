"use client"

import * as React from "react"

import { ConfirmationHero, ConfirmationText, DetailCard, PersonAvatar, ShareSwitch } from "@workspace/ui/predict/app"
import { cn } from "@workspace/ui/lib/utils"

import { FAMILY_ASSETS, FamilyCard, FamilyCardText, FamilyCardTitle } from "../b01/parts"

// Shared parts of Family batch 4: the "What you share with Meera" card, the
// centred confirmation at any height, the lavender fact card and the
// "Meera asked for help" card of the urgent alert.

/* ------------------------------------------------------------------------ */
/* What you share                                                           */
/* ------------------------------------------------------------------------ */

export const SHARE_ITEMS = [
  "Mood",
  "Steps and activity",
  "Sleep",
  "Heart and vitals",
  "Visits",
  "Medicines",
  "Scores",
  "Blood results",
] as const

export type ShareItem = (typeof SHARE_ITEMS)[number]

/** "What you share with Meera": a switch for each kind of record. */
export function ShareCard({
  shared,
  onSharedChange,
  className,
}: {
  shared: ReadonlySet<ShareItem>
  onSharedChange?: (item: ShareItem, on: boolean) => void
  className?: string
}) {
  return (
    <FamilyCard className={cn("top-[149px] gap-2", className)}>
      <FamilyCardTitle>What you share with Meera</FamilyCardTitle>
      {shared.size === 0 ? <FamilyCardText>Nothing is shared.</FamilyCardText> : null}
      <div role="list" className="flex flex-col">
        {SHARE_ITEMS.map((item) => (
          <div role="listitem" key={item}>
            <ShareSwitch
              label={item}
              checked={shared.has(item)}
              onCheckedChange={(on: boolean) => onSharedChange?.(item, on)}
            />
          </div>
        ))}
      </div>
    </FamilyCard>
  )
}

/* ------------------------------------------------------------------------ */
/* Confirmation                                                             */
/* ------------------------------------------------------------------------ */

/** The 120px disc, 28px title, grey text and the 290px actions, with the disc at `top`. */
export function CentredConfirmation({
  top = 223,
  icon,
  title,
  text,
  children,
}: {
  top?: number
  icon: React.ReactNode
  title: React.ReactNode
  text: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="absolute inset-x-0 z-10 flex flex-col items-center gap-4 px-2.5" style={{ top }}>
      <ConfirmationHero icon={icon} title={title}>
        <ConfirmationText className="w-[310px] leading-[1.3]">{text}</ConfirmationText>
      </ConfirmationHero>
      <div className="flex w-[290px] flex-col gap-4">{children}</div>
    </div>
  )
}

/** A person's photo filling the confirmation disc. */
export function DiscPhoto({ src, alt }: { src: string; alt: string }) {
  return <img src={src} alt={alt} width={120} height={120} className="size-full rounded-full object-cover object-top" draggable={false} />
}

/* ------------------------------------------------------------------------ */
/* Cards                                                                    */
/* ------------------------------------------------------------------------ */

/** Solid lavender card: 17px medium title over grey 15px text. */
export function FactCard({
  title,
  children,
  className,
}: {
  title: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <DetailCard title={title} className={cn("py-3.5", className)}>
      <p className="text-[15px] leading-5 text-subtle">{children}</p>
    </DetailCard>
  )
}

/** "Meera asked for help · Today, 25 Nov, 7:12 am" with her photo. */
export function HelpRequestHeader() {
  return (
    <div className="flex w-full items-center gap-3.5">
      <PersonAvatar
        name="Meera"
        src={FAMILY_ASSETS.meeraLarge}
        className="size-[57px] border-2 border-background ring-1 ring-brand dark:ring-primary"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <FamilyCardTitle>Meera asked for help</FamilyCardTitle>
        <FamilyCardText>Today, 25 Nov, 7:12 am</FamilyCardText>
      </div>
    </div>
  )
}
