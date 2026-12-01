"use client"

import * as React from "react"
import { CalendarIcon, FileTextIcon, UsersIcon } from "lucide-react"
import { AppGlassMenu } from "@workspace/ui/predict/app/app-glass"
import { GridIcon } from "@workspace/ui/predict/app/icons"

export function AppGlassMenuDemo() {
  const [open, setOpen] = React.useState(false)
  return (
    <div
      data-slot="app-screen"
      className="relative flex h-[340px] w-[402px] max-w-full items-end overflow-hidden rounded-[35px] bg-[linear-gradient(160deg,var(--lavender),var(--background)_70%)] p-6 font-app text-foreground ring-1 ring-foreground/10"
    >
      <AppGlassMenu
        label="Everything"
        open={open}
        onOpenChange={setOpen}
        items={[
          { label: "Care", icon: <CalendarIcon /> },
          { label: "Family", icon: <UsersIcon /> },
          { label: "Reports", icon: <FileTextIcon /> },
        ]}
      >
        <GridIcon />
      </AppGlassMenu>
    </div>
  )
}
