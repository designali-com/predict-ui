"use client"

import * as React from "react"

import { Button } from "@workspace/ui/components/button"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@workspace/ui/components/drawer"

const markers = [
  ["ApoB", "78 mg/dL"],
  ["LDL-C", "142 mg/dL"],
  ["HbA1c", "5.9 %"],
  ["hs-CRP", "0.8 mg/L"],
  ["Vitamin D", "22 ng/mL"],
  ["Ferritin", "96 ng/mL"],
  ["TSH", "1.9 mIU/L"],
  ["Free T4", "1.2 ng/dL"],
]

export function DrawerSnapPoints() {
  const [container, setContainer] = React.useState<HTMLDivElement | null>(null)

  return (
    <div
      ref={setContainer}
      className="relative flex h-[420px] w-full max-w-[320px] items-center justify-center overflow-hidden rounded-[32px] border bg-muted/40"
    >
      <Drawer snapPoints={[0.4, 1]} showSwipeHandle>
        <DrawerTrigger render={<Button variant="outline" />}>
          All markers
        </DrawerTrigger>
        <DrawerContent container={container}>
          <DrawerHeader>
            <DrawerTitle>All markers</DrawerTitle>
            <DrawerDescription>Drag up to see the full list.</DrawerDescription>
          </DrawerHeader>
          <ul className="flex flex-col divide-y overflow-y-auto p-4">
            {markers.map(([name, value]) => (
              <li key={name} className="flex justify-between py-2">
                <span>{name}</span>
                <span className="text-muted-foreground tabular-nums">{value}</span>
              </li>
            ))}
          </ul>
        </DrawerContent>
      </Drawer>
    </div>
  )
}
