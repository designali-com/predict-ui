"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cn } from "cn"

import { BackButton, TopBar } from "./app-page"
import { PersonAvatar } from "./person-avatar"

// Parts of the Care and You pages: the heading at the top of a surface card
// ("Care team", "You"), the small violet labels between its rows, the
// lavender detail card with an action at its corner ("Thu, 3 Dec · Change"),
// and the frosted sheet that floats over a page ("Book a visit").

/**
 * The top of Care and You: the back button at the left and the person's 60px
 * photo at the right, laid over the page (y = 51).
 */
function ProfileTopBar({
  name,
  avatarSrc,
  onBack,
  className,
  ...props
}: React.ComponentProps<typeof TopBar> & { name: string; avatarSrc?: string; onBack?: () => void }) {
  return (
    <TopBar
      className={cn("absolute inset-x-0 top-0 ps-[39px] pe-[47px] pt-[51px]", className)}
      start={<BackButton onClick={onBack} />}
      end={
        <PersonAvatar
          name={name}
          src={avatarSrc}
          size="lg"
          // The Figma crop: the portrait at 145%, face centred in the circle.
          className="[&_img]:origin-top [&_img]:translate-x-[-3.5px] [&_img]:translate-y-[-21px] [&_img]:scale-[1.45]"
        />
      }
      {...props}
    />
  )
}

/** Title and one short line at the top of a surface card: "Care team / Your doctors…". */
function CardHeading({
  title,
  description,
  className,
  ...props
}: Omit<React.ComponentProps<"header">, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
}) {
  return (
    <header
      data-slot="card-heading"
      className={cn("flex h-[52px] w-full shrink-0 flex-col items-start gap-3 ps-2", className)}
      {...props}
    >
      <h2 className="h-5 text-[21px] leading-6 font-normal text-foreground">{title}</h2>
      {description ? (
        <p className="text-xs leading-[10px] text-foreground">{description}</p>
      ) : null}
    </header>
  )
}

/** 13px violet label over a run of rows inside a card ("Who can see your record"). */
function CardGroupLabel({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="card-group-label"
      className={cn(
        "w-full ps-2 pt-2.5 text-[13px] leading-[1.25] font-medium text-brand dark:text-primary",
        className
      )}
      {...props}
    />
  )
}

/**
 * A solid lavender card with a title, a few lines, and an optional text action
 * pinned to its top corner ("Change", "Edit", "Add").
 */
function DetailCard({
  title,
  action,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  title: React.ReactNode
  /** A `DetailCardAction`. */
  action?: React.ReactNode
}) {
  return (
    <section
      data-slot="detail-card"
      className={cn(
        "relative flex w-full flex-col items-start gap-1 overflow-hidden rounded-[24px] bg-lavender px-[18px] py-3 text-foreground",
        className
      )}
      {...props}
    >
      <h3 className={cn("text-[17px] leading-[1.2] font-medium", action ? "pe-16" : undefined)}>{title}</h3>
      {children}
      {action}
    </section>
  )
}

/** Body text of a detail card: 14px on 20px, grey. */
function DetailCardText({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="detail-card-text" className={cn("text-sm leading-5 text-subtle", className)} {...props} />
}

/** The violet text button in a detail card's top corner. */
function DetailCardAction({ className, ...props }: ButtonPrimitive.Props) {
  return (
    <ButtonPrimitive
      data-slot="detail-card-action"
      className={cn(
        "absolute end-1 top-1.5 flex h-11 min-w-16 items-center justify-center rounded-full px-3 text-sm leading-[1.25] font-medium text-brand outline-none transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary",
        className
      )}
      {...props}
    />
  )
}

/**
 * The frosted sheet that floats over a page with a scrim behind it (Figma
 * "Sheet / Book a visit"): 32px corners, white at 82% over a lavender wash, the
 * violet inner glow and a soft drop shadow. Position it with `className`.
 */
function FloatingSheet({
  scrim = true,
  className,
  children,
  ...props
}: React.ComponentProps<"section"> & { scrim?: boolean }) {
  return (
    <>
      {scrim ? (
        <div aria-hidden="true" data-slot="floating-sheet-scrim" className="absolute inset-0 z-50 bg-black/20" />
      ) : null}
      <section
        role="dialog"
        aria-modal="true"
        data-slot="floating-sheet"
        className={cn(
          "absolute inset-x-[11px] z-50 flex flex-col items-start gap-3 overflow-hidden rounded-[32px] bg-[linear-gradient(rgb(235_230_254/0.2),rgb(235_230_254/0.2)),linear-gradient(rgb(255_255_255/0.82),rgb(255_255_255/0.82))] px-[22px] py-6 text-foreground shadow-[inset_0_0_30px_rgb(66_0_128/0.2),0_12px_40px_rgb(33_0_64/0.22)] backdrop-blur-xl dark:bg-[linear-gradient(rgb(235_230_254/0.06),rgb(235_230_254/0.06)),linear-gradient(rgb(20_10_30/0.88),rgb(20_10_30/0.88))]",
          className
        )}
        {...props}
      >
        {children}
      </section>
    </>
  )
}

/** Title row of a floating sheet: the title, and a "Close" text button at the end. */
function FloatingSheetHeader({
  title,
  onClose,
  closeLabel = "Close",
  className,
  ...props
}: Omit<React.ComponentProps<"header">, "title"> & {
  title: React.ReactNode
  onClose?: () => void
  closeLabel?: React.ReactNode
}) {
  return (
    <header
      data-slot="floating-sheet-header"
      className={cn("flex w-full items-center justify-between", className)}
      {...props}
    >
      <h2 className="text-[21px] leading-[1.25] font-normal">{title}</h2>
      <ButtonPrimitive
        onClick={onClose}
        className="flex h-11 items-center rounded-full px-1 text-[15px] leading-[1.25] text-subtle outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand/40"
      >
        {closeLabel}
      </ButtonPrimitive>
    </header>
  )
}

export {
  CardGroupLabel,
  CardHeading,
  DetailCard,
  DetailCardAction,
  DetailCardText,
  FloatingSheet,
  FloatingSheetHeader,
  ProfileTopBar,
}
