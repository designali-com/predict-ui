"use client"

import * as React from "react"
import {
  Activity,
  Calendar,
  FileText,
  Heart,
  Shield,
  User,
  Users,
  type LucideIcon,
} from "lucide-react"

import { GlassTabs } from "@workspace/ui/components/liquid-glass/glass-tabs"
import { cn } from "@workspace/ui/lib/utils"
import { ShareSwitch } from "@workspace/ui/predict/app/family"
import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { DesktopScreen } from "../../desktop-screen"

// Shared parts of the "Reference layouts > Desktop views" frames in this batch:
// the violet top navigation, the bottom violet fade, the centred page heading,
// the 1006 + 514 two-column body with its "Good to know" aside, the big
// icon prompt, list cards and switch cards.

type NavTab = "today" | "body" | "reports" | "plans" | "family" | "care" | "you"

const navTabs: { value: NavTab; label: string; Icon: LucideIcon }[] = [
  { value: "today", label: "Today", Icon: Activity },
  { value: "body", label: "Body", Icon: Heart },
  { value: "reports", label: "Reports", Icon: FileText },
  { value: "plans", label: "Plans", Icon: Calendar },
  { value: "family", label: "Family", Icon: Users },
  { value: "care", label: "Care", Icon: Shield },
  { value: "you", label: "You", Icon: User },
]

/** The 1826 × 64 violet pill across the top, its selected tab a lavender glass lens. */
export function DesktopTopNav({ active = "today" }: { active?: NavTab }) {
  const [value, setValue] = React.useState<NavTab>(active)
  return (
    <header className="absolute top-[43px] left-[47px] z-20 flex h-16 w-[1826px] items-center gap-6 rounded-full bg-brand px-6 py-2 text-white">
      <p className="text-2xl leading-none font-medium">Predict</p>
      <GlassTabs
        aria-label="Sections"
        size="lg"
        value={value}
        onValueChange={setValue}
        highlightClassName="bg-lavender"
        className="ms-auto flex-1 justify-between bg-transparent! p-0! ps-[100px] dark:bg-transparent!"
        options={navTabs.map(({ value: tab, label, Icon }) => {
          const selected = tab === value
          return {
            value: tab,
            icon: <Icon className={cn("size-5!", selected ? "text-brand" : "text-white")} />,
            label: (
              <span
                className={cn(
                  "inline-block w-[72px] text-start text-base",
                  selected ? "font-medium text-brand" : "font-normal text-white"
                )}
              >
                {label}
              </span>
            ),
          }
        })}
      />
    </header>
  )
}

/** Root of every frame here: page, violet fade at the bottom, top navigation. */
export function DesktopShell({
  active,
  children,
  overlay,
}: {
  active?: NavTab
  children: React.ReactNode
  /** Anything pinned outside the main column, such as a floating navigation. */
  overlay?: React.ReactNode
}) {
  return (
    <DesktopScreen>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[289px] bg-linear-to-t from-brand to-transparent blur-[0.5px]"
      />
      <DesktopTopNav active={active} />
      <main className="absolute top-[179px] left-[47px] flex w-[1826px] flex-col gap-6 pb-6">{children}</main>
      {overlay}
    </DesktopScreen>
  )
}

/** Centred 40px title with a 17px line under it. */
export function PageHeading({ title, lead }: { title: string; lead: string }) {
  return (
    <>
      <h1 className="w-full text-center text-[40px] leading-[46px] font-medium text-foreground">{title}</h1>
      <p className="w-full text-center text-[17px] leading-none text-subtle">{lead}</p>
    </>
  )
}

/** The 1006px main column and the 514px aside, 28px apart. */
export function TwoColumn({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="flex w-full items-start gap-7">
      <div className="flex w-[1006px] shrink-0 flex-col items-start gap-5">{children}</div>
      <div className="flex w-[514px] shrink-0 flex-col gap-4">{aside ?? <GoodToKnow />}</div>
    </div>
  )
}

/** The lavender aside card. */
export function GoodToKnow({
  children = "Placeholder content for design review. Values are examples.",
}: {
  children?: React.ReactNode
}) {
  return (
    <SurfaceCard tone="lavender" padding="md" className="w-full gap-1.5">
      <p className="text-[15px] leading-none font-medium text-brand dark:text-primary">Good to know</p>
      <p className="text-sm leading-5 text-foreground">{children}</p>
    </SurfaceCard>
  )
}

/** A 120px lavender disc with a big icon, a 28px title and a line, then actions. */
export function IconPrompt({
  icon,
  title,
  lead,
  actions,
}: {
  icon: React.ReactNode
  title: string
  lead: string
  actions: React.ReactNode
}) {
  return (
    <div className="flex w-full flex-col items-start gap-5">
      <div className="flex w-full flex-col items-center gap-3.5">
        <div aria-hidden className="h-[60px]" />
        <span className="flex size-[120px] items-center justify-center rounded-full bg-lavender text-brand dark:text-primary [&_svg]:size-[52px] [&_svg]:stroke-[1.25]">
          {icon}
        </span>
        <h1 className="text-center text-[28px] leading-[34px] font-medium text-foreground">{title}</h1>
        <p className="text-center text-base leading-[22px] text-subtle">{lead}</p>
      </div>
      <div className="flex items-start gap-3">{actions}</div>
    </div>
  )
}

export interface ListCardItem {
  icon: React.ReactNode
  title: string
  meta: string
}

/** Lavender card of rows: icon tile, title, grey meta, chevron. */
export function ListCard({ items }: { items: ListCardItem[] }) {
  return (
    <SurfaceCard tone="lavender" padding="none" className="w-full p-2">
      <ListGroup divided>
        {items.map((item) => (
          <ListRow
            key={item.title}
            leading={<IconTile>{item.icon}</IconTile>}
            title={item.title}
            meta={item.meta}
          />
        ))}
      </ListGroup>
    </SurfaceCard>
  )
}

/** Lavender card of labelled switches. */
export function SwitchCard({ items }: { items: { label: string; on: boolean }[] }) {
  return (
    <SurfaceCard tone="lavender" padding="none" className="w-full p-2">
      <div className="flex flex-col divide-y divide-brand/8 dark:divide-white/10">
        {items.map((item) => (
          <div key={item.label} className="px-3 py-[7px]">
            <ShareSwitch label={item.label} defaultChecked={item.on} />
          </div>
        ))}
      </div>
    </SurfaceCard>
  )
}

/** A lavender card with a 17px title and a 14px line ("Growth / On track."). */
export function InfoCard({
  title,
  text,
  className,
  ...props
}: React.ComponentProps<"div"> & { title: string; text: string }) {
  return (
    <SurfaceCard tone="lavender" padding="none" className={cn("w-full gap-1 p-[18px]", className)} {...props}>
      <p className="text-[17px] leading-none font-medium text-foreground">{title}</p>
      <p className="text-sm leading-5 text-subtle">{text}</p>
    </SurfaceCard>
  )
}
