"use client"

import * as React from "react"

import { Button } from "@workspace/ui/components/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@workspace/ui/components/drawer"

export function DrawerNonModal() {
  const [container, setContainer] = React.useState<HTMLDivElement | null>(null)

  return (
    <div
      ref={setContainer}
      className="relative flex h-[420px] w-full max-w-[320px] flex-col items-center justify-center gap-3 overflow-hidden rounded-[32px] border bg-muted/40 p-6 text-center"
    >
      <p className="text-xs text-muted-foreground">
        The page stays usable while the drawer is open.
      </p>
      <Drawer modal={false}>
        <DrawerTrigger render={<Button variant="secondary" />}>
          Show tip
        </DrawerTrigger>
        <DrawerContent container={container}>
          <DrawerHeader>
            <DrawerTitle>Tip</DrawerTitle>
            <DrawerDescription>
              Drink water before your draw. It makes the veins easier to find.
            </DrawerDescription>
          </DrawerHeader>
          <div className="p-4">
            <DrawerClose render={<Button variant="outline" className="w-full" />}>
              Got it
            </DrawerClose>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  )
}
