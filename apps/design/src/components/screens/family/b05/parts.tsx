import * as React from "react"

import { ConfirmationHero, ConfirmationText, DetailCard } from "@workspace/ui/predict/app"
import { ChevronRightIcon } from "@workspace/ui/predict/app/icons"
import { cn } from "@workspace/ui/lib/utils"

import { FamilyScreen, FamilyTopBar } from "../b01/parts"

// Shared parts of Family batch 5 (adding a child, Aarav's consent and the
// large-text Family home): the step page with its "N steps left" strip, the
// lavender fact card and the large-text family row.

/* ------------------------------------------------------------------------ */
/* Step pages                                                               */
/* ------------------------------------------------------------------------ */

/**
 * A step of adding a child: back button, the lavender "2 steps left" strip,
 * the 120px disc with its 28px title and grey text, and the 290px actions.
 * `top` is where the disc starts.
 */
export function StepPage({
  strip,
  top = 223,
  icon,
  title,
  text,
  children,
  after,
}: {
  strip?: React.ReactNode
  top?: number
  icon: React.ReactNode
  title: React.ReactNode
  text: React.ReactNode
  /** The actions, 290 wide. */
  children: React.ReactNode
  /** Anything under the actions at full width (a card). */
  after?: React.ReactNode
}) {
  return (
    <FamilyScreen>
      <FamilyTopBar strip={strip} />
      <div className="absolute inset-x-0 z-10 flex flex-col items-center gap-4 px-2.5" style={{ top }}>
        <ConfirmationHero icon={icon} title={title}>
          <ConfirmationText className="w-[310px] leading-[1.3]">{text}</ConfirmationText>
        </ConfirmationHero>
        <div className="flex w-[290px] flex-col gap-4">{children}</div>
        {after}
      </div>
    </FamilyScreen>
  )
}

/** Grey centred note under the actions of a step page. */
export function StepNote({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      className={cn("-mx-2.5 w-[310px] text-center text-base leading-[1.3] text-subtle", className)}
      {...props}
    />
  )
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
    <DetailCard role="listitem" title={title} className={cn("py-3.5", className)}>
      <p className="text-[15px] leading-5 text-subtle">{children}</p>
    </DetailCard>
  )
}

/** A family row at the largest text size: name over a 21px grey status, then a chevron. */
export function LargeFamilyRow({ name, status }: { name: string; status: string }) {
  return (
    <div role="listitem" className="contents">
      <button
        type="button"
        className="flex w-full items-center gap-3 rounded-[16px] py-3 text-start outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
      >
        <span className="flex min-w-0 flex-1 flex-col gap-1 leading-[1.3]">
          <span className="text-[21px] text-foreground">{name}</span>
          <span className="text-[21px] text-subtle">{status}</span>
        </span>
        <ChevronRightIcon className="shrink-0 text-faint" />
      </button>
    </div>
  )
}
