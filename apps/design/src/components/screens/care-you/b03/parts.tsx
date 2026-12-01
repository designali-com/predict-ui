"use client"

import * as React from "react"
import { Trash2Icon } from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"
import { AppDock } from "@workspace/ui/predict/app/app-dock"
import { AppField, AppFieldDescription, AppFieldLabel, AppInput } from "@workspace/ui/predict/app/app-field"
import { VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { CardHeading, DetailCard, DetailCardText, ProfileTopBar } from "@workspace/ui/predict/app/care"
import {
  ConfirmationHero,
  ConfirmationText,
  DangerLink,
} from "@workspace/ui/predict/app/confirmation"
import { ClockIcon } from "@workspace/ui/predict/app/icons"
import { ButtonStack, PredictButton } from "@workspace/ui/predict/app/predict-button"
import { GlassSurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"

// Shared parts of the "Proposed Care and You" delete-account and data screens
// in this batch: the page with the back button, Rohan's photo and the dock;
// the 346px glass card; the list of companies that receive data; the
// confirmation tops (trash disc, clock disc); the delete form; and the glass
// sheet that rises from the bottom edge.

/* -------------------------------------------------------------------------- */
/* Page                                                                        */
/* -------------------------------------------------------------------------- */

/**
 * The page: the violet band at the bottom, and (with `chrome`) the back button,
 * Rohan's photo and the dock. Signed-out screens have no chrome.
 */
function CarePage({ chrome = true, children }: { chrome?: boolean; children: React.ReactNode }) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" />
      {chrome ? <ProfileTopBar name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} /> : null}
      {children}
      {chrome ? <AppDock active="today" /> : null}
    </Screen>
  )
}

/** The 346px glass card, centred, its top at `top` px. */
function CareCard({
  top,
  className,
  children,
  "aria-label": ariaLabel,
}: {
  top: number
  className?: string
  children: React.ReactNode
  "aria-label"?: string
}) {
  return (
    <GlassSurfaceCard
      role="region"
      aria-label={ariaLabel}
      className={cn("absolute left-1/2 z-10 w-[346px] -translate-x-1/2 gap-[19px] rounded-[32px] p-6", className)}
      style={{ top }}
    >
      {children}
    </GlassSurfaceCard>
  )
}

/** A card of lavender notes and one main action ("Parent or guardian", "Book a blood test"). */
function NotesCard({
  top,
  title,
  description,
  notes,
  action,
}: {
  top: number
  title: string
  description: React.ReactNode
  notes: { title: React.ReactNode; text: React.ReactNode }[]
  action: React.ReactNode
}) {
  return (
    <CareCard top={top} aria-label={title}>
      <CardHeading title={title} description={description} className="ps-0" />
      {notes.map((note, i) => (
        <DetailCard key={i} title={note.title} className="py-[18px]">
          <DetailCardText>{note.text}</DetailCardText>
        </DetailCard>
      ))}
      <PredictButton block>{action}</PredictButton>
    </CareCard>
  )
}

/* -------------------------------------------------------------------------- */
/* Who receives your data                                                      */
/* -------------------------------------------------------------------------- */

type Recipient = { name: string; what: string; why: string }

/** A company that gets data: its name, what it gets, then why and where. */
function RecipientList({ recipients, gap = 19 }: { recipients: Recipient[]; gap?: number }) {
  return (
    <ul className="flex w-full flex-col" style={{ gap }}>
      {recipients.map((r) => (
        <li key={r.name} className="flex flex-col gap-0.5">
          <span className="text-[15px] leading-[1.25] font-medium text-foreground">{r.name}</span>
          <span className="text-[13px] leading-[1.25] text-subtle">{r.what}</span>
          <span className="text-[13px] leading-[1.25] text-subtle">{r.why}</span>
        </li>
      ))}
    </ul>
  )
}

function RecipientsCard({
  top,
  description,
  recipients,
  gap,
}: {
  top: number
  description: string
  recipients: Recipient[]
  gap?: number
}) {
  return (
    <CareCard top={top} aria-label="Who receives your data" className="gap-3">
      <CardHeading title="Who receives your data" description={description} className="mb-[7px] ps-0" />
      <RecipientList recipients={recipients} gap={gap} />
    </CareCard>
  )
}

/* -------------------------------------------------------------------------- */
/* Confirmation tops                                                           */
/* -------------------------------------------------------------------------- */

/** The 64px trash disc and a 28px title, with grey text under it. */
function TrashHero({ title, children }: { title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <ConfirmationHero size="md" icon={<Trash2Icon strokeWidth={1.6} />} title={title} className="gap-2.5">
      {children}
    </ConfirmationHero>
  )
}

/** The 120px clock disc of a pending deletion and its title. */
function ClockHero({
  title,
  titleWidth = 340,
  children,
}: {
  title: React.ReactNode
  titleWidth?: number
  children?: React.ReactNode
}) {
  return (
    <ConfirmationHero
      icon={<ClockIcon className="size-[52px]"/>}
      title={<span className="mx-auto block" style={{ maxWidth: titleWidth }}>{title}</span>}
    >
      {children}
    </ConfirmationHero>
  )
}

/** Column of centred content under the top bar. */
function CenterColumn({
  top,
  gap = 10,
  className,
  children,
}: {
  top: number
  gap?: number
  className?: string
  children: React.ReactNode
}) {
  return (
    <main
      className={cn("absolute inset-x-0 z-10 flex flex-col items-center px-2.5", className)}
      style={{ top, gap }}
    >
      {children}
    </main>
  )
}

/* -------------------------------------------------------------------------- */
/* Delete form                                                                 */
/* -------------------------------------------------------------------------- */

/** "Delete your account?": what goes, the typed confirmation, password, and the actions. */
function DeleteAccountForm() {
  const [phrase, setPhrase] = React.useState("delete my account")
  const [password, setPassword] = React.useState("password")
  const ready = phrase.trim().toLowerCase() === "delete my account"

  return (
    <CenterColumn top={131}>
      <TrashHero title="Delete your account?">
        <ConfirmationText size="sm">
          Every device signs out now. After 30 days your readings, reports, photos, logs, chats, family
          sharing and blood-test orders are erased. For a copy, download it first.
        </ConfirmationText>
        <ConfirmationText size="xs">
          Your clinic keeps its record of you and may still contact you. Read what is erased and kept.
        </ConfirmationText>
      </TrashHero>

      <AppField className="w-[290px]">
        <AppFieldLabel className="ps-0 font-normal">Type delete my account to confirm</AppFieldLabel>
        <AppInput value={phrase} onChange={(e) => setPhrase(e.currentTarget.value)} />
      </AppField>

      <AppField className="w-[290px]">
        <AppFieldLabel className="ps-0 font-normal">Your password, if you have one</AppFieldLabel>
        <AppInput type="password" value={password} onChange={(e) => setPassword(e.currentTarget.value)} />
        <AppFieldDescription className="ps-0">
          No password? Sign out, sign back in, and delete within 15 minutes.
        </AppFieldDescription>
      </AppField>

      <ButtonStack>
        <PredictButton variant="destructive" glass={false} block disabled={!ready}>
          Delete account
        </PredictButton>
        <PredictButton variant="accent" block className="text-base">
          Keep my account
        </PredictButton>
      </ButtonStack>
      <DangerLink weight="medium">Delete now instead</DangerLink>
    </CenterColumn>
  )
}

/* -------------------------------------------------------------------------- */
/* Bottom sheet                                                                */
/* -------------------------------------------------------------------------- */

/** The glass sheet rising from the bottom edge, with its violet grab handle. */
function GlassSheet({
  top,
  className,
  children,
  "aria-label": ariaLabel,
}: {
  top: number
  className?: string
  children: React.ReactNode
  "aria-label"?: string
}) {
  return (
    <GlassSurfaceCard
      role="dialog"
      aria-label={ariaLabel}
      className={cn(
        "absolute inset-x-0 bottom-[-40px] z-50 items-center rounded-[40px] px-[30px] pt-5 pb-[60px]",
        className
      )}
      style={{ top }}
    >
      <span aria-hidden="true" className="h-[7px] w-[149px] shrink-0 rounded-full bg-brand/50 dark:bg-primary/50" />
      {children}
    </GlassSurfaceCard>
  )
}

export {
  CareCard,
  CarePage,
  CenterColumn,
  ClockHero,
  DeleteAccountForm,
  GlassSheet,
  NotesCard,
  RecipientsCard,
  TrashHero,
  type Recipient,
}
