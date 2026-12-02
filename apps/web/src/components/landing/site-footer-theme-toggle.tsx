"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

/** Light/dark switch for the footer. Both icons render and CSS picks one, so there is no hydration flash. */
export function SiteFooterThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="flex size-7 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/30"
    >
      <Moon aria-hidden className="size-4 dark:hidden" strokeWidth={1.5} />
      <Sun aria-hidden className="hidden size-4 dark:block" strokeWidth={1.5} />
    </button>
  )
}
