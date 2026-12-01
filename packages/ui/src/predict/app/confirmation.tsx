"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cn } from "cn"

// Pages that confirm or ask before something happens ("You are booked",
// "Shared with Dr. Mehta", "Delete your account?"): a large lavender disc with
// a letter or icon, a 28px title and centred grey text. Also the red actions
// for deleting, and the frosted toast that reports a change.

/** The dark red of destructive text and the pale red of its fill (no theme token yet). */
const dangerText = "text-danger dark:text-[#ff8a8f]"

/** The centred top of a confirmation page. */
function ConfirmationHero({
  icon,
  size = "lg",
  eyebrow,
  title,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"header">, "title"> & {
  /** A letter ("M") or an icon. Icons are sized by `size`. */
  icon: React.ReactNode
  /** `lg` is the 120px disc, `md` the 64px one (with tighter spacing). */
  size?: "lg" | "md"
  /** Violet line under the disc ("You are booked"). */
  eyebrow?: React.ReactNode
  title: React.ReactNode
}) {
  return (
    <header
      data-slot="confirmation-hero"
      className={cn(
        "flex w-full flex-col items-center text-center",
        size === "lg" ? "gap-3.5" : "gap-2.5",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex shrink-0 items-center justify-center rounded-full bg-lavender leading-[1.25] font-medium text-brand dark:text-primary",
          size === "lg"
            ? "size-[120px] text-[44px] [&_svg:not([class*='size-'])]:size-[52px]"
            : "size-16 text-2xl [&_svg:not([class*='size-'])]:size-7"
        )}
      >
        {icon}
      </span>
      {eyebrow ? (
        <p className="text-sm leading-[1.25] font-medium text-brand dark:text-primary">{eyebrow}</p>
      ) : null}
      <h1 className="w-[340px] max-w-full text-[28px] leading-[34px] font-medium text-foreground">{title}</h1>
      {children}
    </header>
  )
}

/** Grey text under a confirmation title: 16/22 by default, `size="sm"` 15/22, `size="xs"` 14px. */
function ConfirmationText({
  size = "md",
  className,
  ...props
}: React.ComponentProps<"p"> & { size?: "md" | "sm" | "xs" }) {
  return (
    <p
      data-slot="confirmation-text"
      className={cn(
        "w-[330px] max-w-full text-center text-subtle",
        size === "md" && "text-base leading-[22px]",
        size === "sm" && "text-[15px] leading-[22px]",
        size === "xs" && "text-sm leading-[1.25]",
        className
      )}
      {...props}
    />
  )
}

/** The pale red pill for the one destructive action ("Delete account"). 48px, 290 wide by default. */
function DangerButton({ className, ...props }: ButtonPrimitive.Props) {
  return (
    <ButtonPrimitive
      data-slot="danger-button"
      className={cn(
        "inline-flex h-12 w-[290px] max-w-full shrink-0 items-center justify-center rounded-full bg-danger-soft px-6 text-base leading-6 outline-none transition-colors hover:bg-[#f7dadc] focus-visible:ring-2 focus-visible:ring-danger/40 active:translate-y-px disabled:pointer-events-none disabled:opacity-50 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 dark:bg-danger/30",
        dangerText,
        className
      )}
      {...props}
    />
  )
}

/** Red text action, 44px tall ("Delete now instead"). `weight="medium"` is 15px medium. */
function DangerLink({
  weight = "regular",
  className,
  ...props
}: ButtonPrimitive.Props & { weight?: "regular" | "medium" }) {
  return (
    <ButtonPrimitive
      data-slot="danger-link"
      className={cn(
        "inline-flex h-11 items-center justify-center rounded-full px-1 leading-[1.25] outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-danger/40",
        weight === "medium" ? "text-[15px] font-medium" : "text-base",
        dangerText,
        className
      )}
      {...props}
    />
  )
}

/** Red row title, for a destructive row in a list ("Delete account", "Cancel visit"). */
function DangerText({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="danger-text" className={cn(dangerText, className)} {...props} />
}

/**
 * A frosted note that reports what just happened ("Account kept. Sharing and
 * sync are back."). Announced politely. Position it with `className`.
 */
function AppToast({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="status"
      aria-live="polite"
      data-slot="app-toast"
      className={cn(
        "flex items-center justify-between overflow-hidden rounded-[26px] bg-[linear-gradient(rgb(235_230_254/0.2),rgb(235_230_254/0.2)),linear-gradient(rgb(255_255_255/0.82),rgb(255_255_255/0.82))] px-5 py-[17px] text-base leading-[1.25] text-foreground shadow-[inset_0_0_30px_rgb(66_0_128/0.2),0_8px_28px_rgb(33_0_64/0.22)] backdrop-blur-xl dark:bg-[linear-gradient(rgb(235_230_254/0.06),rgb(235_230_254/0.06)),linear-gradient(rgb(20_10_30/0.88),rgb(20_10_30/0.88))]",
        className
      )}
      {...props}
    />
  )
}

export { AppToast, ConfirmationHero, ConfirmationText, DangerButton, DangerLink, DangerText }
