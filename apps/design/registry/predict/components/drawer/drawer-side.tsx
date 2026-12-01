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

export function DrawerSide() {
  const [container, setContainer] = React.useState<HTMLDivElement | null>(null)

  return (
    <div
      ref={setContainer}
      className="relative flex h-[420px] w-full max-w-[320px] items-center justify-center overflow-hidden rounded-[32px] border bg-muted/40"
    >
      <Drawer swipeDirection="right" showSwipeHandle>
        <DrawerTrigger render={<Button variant="outline" />}>Filters</DrawerTrigger>
        <DrawerContent container={container}>
          <div className="flex flex-1 flex-col">
            <DrawerHeader>
              <DrawerTitle>Filters</DrawerTitle>
              <DrawerDescription>Swipe right to close.</DrawerDescription>
            </DrawerHeader>
            <div className="flex flex-col gap-2 p-4">
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="accent-primary" />
                Out of range
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-primary" />
                In range
              </label>
            </div>
            <DrawerFooter>
              <DrawerClose render={<Button />}>Apply</DrawerClose>
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  )
}
