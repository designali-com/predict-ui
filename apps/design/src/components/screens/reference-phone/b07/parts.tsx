"use client"

import * as React from "react"
import { cn } from "@workspace/ui/lib/utils"
import { IconTile, ListGroup, ListRow, PredictButton } from "@workspace/ui/predict/app"

import { LavenderCard } from "../../app-map/b01/parts"
import { RowSwitch } from "../../app-map/b04/parts"
import { FamilyCard, FamilyPage } from "../../app-map/b14/parts"

// Shared parts of reference phone batch 07. The quick log pages repeat the app
// map's plain flow page (back button, 30px title, tinted fields, the lavender
// switch card, Good to know, the violet band; batch 4) and the centred state
// page (batch 11). The settings frames (Devices, Notifications, Your consent,
// Access log, export, delete) repeat the Family pages on Twin (batch 14): the
// back header, a glass card from y = 151 and the dock with the menu open.

export { GoodToKnow, LavenderCard } from "../../app-map/b01/parts"
export { FlowPage, SwitchList, TintField } from "../../app-map/b04/parts"
export { CentredState, SoftAction, WhitePage } from "../../app-map/b11/parts"
export { FamilyCard, FamilyPage, RowSwitch }

/* -------------------------------------------------------------------------- */
/* Quick log                                                                   */
/* -------------------------------------------------------------------------- */

export type Choice = { title: string; text: string }

/** Lavender choice cards (17px title, 14px line), one of which can be picked. */
export function ChoiceCards({ label, choices }: { label: string; choices: Choice[] }) {
  const [picked, setPicked] = React.useState<string | null>(null)
  return (
    <div role="radiogroup" aria-label={label} className="flex w-full flex-col gap-4">
      {choices.map((choice) => {
        const selected = picked === choice.title
        return (
          <button
            key={choice.title}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => setPicked(choice.title)}
            className="w-full rounded-[40px] text-start outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            <LavenderCard
              padding="none"
              className={cn(
                "gap-1 p-[18px] transition-shadow",
                selected && "ring-2 ring-brand ring-inset dark:ring-primary"
              )}
            >
              <span className="text-[17px] leading-[1.25] font-medium text-foreground">{choice.title}</span>
              <span className="text-sm leading-5 text-subtle">{choice.text}</span>
            </LavenderCard>
          </button>
        )
      })}
    </div>
  )
}

/** The line every reference "Good to know" card carries. */
export const PLACEHOLDER_NOTE = "Placeholder content for design review. Values are examples."

/* -------------------------------------------------------------------------- */
/* Settings on Twin                                                            */
/* -------------------------------------------------------------------------- */

export type SettingsRow = { title: string; meta: string; Icon: React.ComponentType<{ strokeWidth?: number }> }

/** A settings glass card of rows that open a page: lavender icon tile, name, meta, chevron. */
export function RowsCard({ title, detail, rows }: { title: string; detail: string; rows: SettingsRow[] }) {
  return (
    <FamilyCard title={title} detail={detail} className="h-[275px] justify-between">
      <ListGroup className="-mx-[7px] gap-[9px]">
        {rows.map(({ title: rowTitle, meta, Icon }) => (
          <ListRow
            key={rowTitle}
            leading={
              <IconTile>
                <Icon strokeWidth={2} />
              </IconTile>
            }
            title={rowTitle}
            meta={meta}
          />
        ))}
      </ListGroup>
    </FamilyCard>
  )
}

/** A settings glass card of switches under a hairline. */
export function SwitchesCard({
  title,
  detail,
  rows,
}: {
  title: string
  detail: string
  rows: { label: string; on?: boolean }[]
}) {
  return (
    <FamilyCard title={title} detail={detail} className="h-[335px] justify-between">
      <span aria-hidden className="h-px w-full shrink-0 bg-[#dadada] dark:bg-white/10" />
      <div className="flex w-full flex-col gap-1.5">
        {rows.map((row) => (
          <RowSwitch key={row.label} label={row.label} defaultChecked={row.on} />
        ))}
      </div>
    </FamilyCard>
  )
}

/** A centred state on the settings page: the 120px lavender disc, 28px title, its line and actions. */
export function SettingsState({
  icon,
  title,
  text,
  top,
  children,
}: {
  icon: React.ReactNode
  title: React.ReactNode
  text: React.ReactNode
  /** Top of the icon disc, measured from the top of the page. */
  top: number
  children: React.ReactNode
}) {
  return (
    <FamilyPage>
      {/* FamilyPage content starts at y = 151. */}
      <div className="flex w-[402px] flex-col items-center gap-4 px-2.5" style={{ paddingTop: top - 151 }}>
        <div className="flex w-full flex-col items-center gap-3.5 text-center">
          <span
            aria-hidden
            className="flex size-[120px] items-center justify-center rounded-full bg-lavender text-brand dark:bg-white/10 dark:text-primary [&_svg]:size-[52px]"
          >
            {icon}
          </span>
          <h1 className="text-[28px] leading-[34px] font-medium text-foreground">{title}</h1>
          <p className="text-base leading-[22px] text-subtle">{text}</p>
        </div>
        {children}
      </div>
    </FamilyPage>
  )
}

export { PredictButton }
