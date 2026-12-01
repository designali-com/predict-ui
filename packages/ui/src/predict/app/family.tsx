"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { Switch, SwitchThumb } from "@ui-sdk/react/switch"
import { cn } from "cn"

import { DialMarker } from "./body-hero"
import { ChevronRightIcon } from "./icons"

// The Family flow: people on the ring, who said what, what each person shares,
// and the "who sees what" switches.

/** A family member's photo placed on the dial ring at `step` (× 16°, 0 is the top). */
function RingPerson({
  step,
  name,
  src,
  className,
  ...props
}: Omit<React.ComponentProps<typeof DialMarker>, "children"> & { name: string; src: string }) {
  return (
    <DialMarker step={step} tilt={false} className={cn("size-[60px]", className)} {...props}>
      <img src={src} alt={name} width={60} height={60} className="size-full rounded-full" draggable={false} />
    </DialMarker>
  )
}

/**
 * The family status over the ring: a soft white glow with the headline and
 * who was last heard from ("No one has asked for help").
 */
function RingStatus({
  title,
  description,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & { title: React.ReactNode; description?: React.ReactNode }) {
  return (
    <div
      data-slot="ring-status"
      className={cn("relative isolate flex w-[290px] flex-col items-center gap-[3px] text-center", className)}
      {...props}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 -top-5 -z-10 h-[92px] rounded-[50%] bg-background blur-[12px]"
      />
      <p className="text-[21px] leading-[1.3] text-foreground">{title}</p>
      {description ? <p className="text-[15px] leading-[1.3] text-subtle">{description}</p> : null}
    </div>
  )
}

/** A row in a family card: name or setting, its status in grey, a chevron. */
function FamilyRow({
  title,
  status,
  className,
  ...props
}: Omit<ButtonPrimitive.Props, "title"> & { title: React.ReactNode; status?: React.ReactNode }) {
  return (
    <div role="listitem" className="contents">
      <ButtonPrimitive
        data-slot="family-row"
        className={cn(
          "flex h-[54px] w-full items-center gap-3 rounded-[16px] py-3 text-start outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
          className
        )}
        {...props}
      >
        <span className="min-w-0 flex-1 text-base text-foreground">{title}</span>
        {status ? <span className="shrink-0 text-[15px] whitespace-nowrap text-subtle">{status}</span> : null}
        <ChevronRightIcon className="shrink-0 text-faint" />
      </ButtonPrimitive>
    </div>
  )
}

/** A setting someone shares, on ui-sdk's Switch: "Mood ◯". */
function ShareSwitch({
  label,
  className,
  ...props
}: Omit<React.ComponentProps<typeof Switch>, "children"> & { label: string }) {
  return (
    <label
      data-slot="share-switch"
      className={cn("flex h-[46px] w-full cursor-pointer items-center gap-3", className)}
    >
      <span className="min-w-0 flex-1 text-base text-foreground">{label}</span>
      <Switch
        className="relative inline-flex h-[26px] w-[48.5px] shrink-0 items-center rounded-full border border-transparent bg-[#80788f] shadow-button outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/40 data-checked:bg-brand dark:bg-white/25 dark:data-checked:bg-primary"
        {...props}
      >
        <SwitchThumb className="block size-6 rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.2)] transition-[translate] duration-200 data-checked:translate-x-[22.5px] rtl:data-checked:-translate-x-[22.5px]" />
      </Switch>
    </label>
  )
}

/** The lavender note beside the back button: what the other person can see. */
function ShareStrip({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="share-strip"
      aria-live="polite"
      className={cn(
        "rounded-[20px] bg-lavender px-3.5 py-[9px] text-[15px] leading-5 whitespace-nowrap text-brand dark:text-primary",
        className
      )}
      {...props}
    />
  )
}

/** One thing someone shared lately: "Steps up · 5,500 a day. Walks resumed." */
function ChangeCard({
  title,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & { title: React.ReactNode }) {
  return (
    <div
      data-slot="change-card"
      role="listitem"
      className={cn("flex w-full flex-col gap-1 rounded-[24px] bg-lavender px-[18px] py-3.5", className)}
      {...props}
    >
      <p className="text-[17px] font-medium text-foreground">{title}</p>
      <p className="text-[15px] leading-5 text-subtle">{children}</p>
    </div>
  )
}

export { ChangeCard, FamilyRow, RingPerson, RingStatus, ShareStrip, ShareSwitch }
