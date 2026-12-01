"use client"

import * as React from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@ui-sdk/react/avatar"
import { cn } from "cn"

// Avatars of the app flows, on ui-sdk's Avatar: a photo in a ring, or the
// person's initial on lavender while there is no photo.

const sizes = {
  sm: "size-8 text-sm",
  md: "size-10 text-base",
  lg: "size-[60px] text-xl",
  xl: "size-[72px] text-2xl",
} as const

type PersonAvatarProps = Omit<React.ComponentProps<typeof Avatar>, "children"> & {
  /** Full name. The first letter is the fallback. */
  name: string
  src?: string
  size?: keyof typeof sizes
  /** Draw the thin dark ring the photo sits in at the top of Today. */
  ring?: boolean
}

function PersonAvatar({ name, src, size = "md", ring = false, className, ...props }: PersonAvatarProps) {
  return (
    <Avatar
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-lavender font-medium text-brand select-none dark:text-primary",
        ring && "ring-1 ring-foreground",
        sizes[size],
        className
      )}
      {...props}
    >
      {src ? (
        <AvatarImage src={src} alt={name} className="size-full object-cover object-top" />
      ) : null}
      <AvatarFallback className="leading-none">{name.trim().charAt(0).toUpperCase()}</AvatarFallback>
    </Avatar>
  )
}

/**
 * The 40px rounded tile at the start of a row: an icon or a letter in violet on
 * lavender ("M" for Dr. Mehta, the drop for Blood test).
 */
function IconTile({
  tone = "lavender",
  className,
  ...props
}: React.ComponentProps<"span"> & { tone?: "lavender" | "white" | "brand" }) {
  return (
    <span
      data-slot="icon-tile"
      className={cn(
        "inline-flex size-10 shrink-0 items-center justify-center rounded-[20px] text-base leading-[1.25] font-medium [&_svg:not([class*='size-'])]:size-5",
        tone === "lavender" && "bg-lavender text-brand dark:text-primary",
        tone === "white" && "bg-background text-brand shadow-[0_2px_8px_rgb(66_0_128/0.08)] dark:text-primary",
        tone === "brand" && "bg-brand text-white",
        className
      )}
      {...props}
    />
  )
}

export { IconTile, PersonAvatar, type PersonAvatarProps }
