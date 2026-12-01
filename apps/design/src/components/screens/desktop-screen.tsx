import * as React from "react"
import { cn } from "@workspace/ui/lib/utils"

/**
 * Root of every desktop screen: a 1920 × 1080 canvas painted with the --app-* theme,
 * so it renders in light or dark mode. Register it with `desktopScreen(...)`.
 */
export function DesktopScreen({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="desktop-screen"
      className={cn(
        "relative isolate flex h-[1080px] w-[1920px] flex-col overflow-hidden bg-background font-app text-foreground",
        className
      )}
      {...props}
    />
  )
}
