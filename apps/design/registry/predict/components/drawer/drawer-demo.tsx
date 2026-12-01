"use client"

import * as React from "react"

import { Button } from "@workspace/ui/components/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@workspace/ui/components/drawer"

export function DrawerDemo() {
  const [container, setContainer] = React.useState<HTMLDivElement | null>(null)

  return (
    <div
      ref={setContainer}
      className="relative flex h-[420px] w-full max-w-[320px] items-center justify-center overflow-hidden rounded-[32px] border bg-muted/40"
    >
      <Drawer showSwipeHandle>
        <DrawerTrigger render={<Button />}>Book a test</DrawerTrigger>
        <DrawerContent container={container}>
          <DrawerHeader>
            <DrawerTitle>Book your next panel</DrawerTitle>
            <DrawerDescription>
              A nurse visits your home. Fast for 10 hours before the draw.
            </DrawerDescription>
          </DrawerHeader>
          <div className="p-4 text-muted-foreground">Thursday, 8:30 AM</div>
          <DrawerFooter>
            <Button>Confirm</Button>
            <DrawerClose render={<Button variant="outline" />}>Cancel</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  )
}
