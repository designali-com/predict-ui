"use client"

import * as React from "react"
import { EllipsisVerticalIcon, FileTextIcon, PlusIcon, SearchIcon, UsersRoundIcon } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"

import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { GlassLayer } from "@workspace/ui/components/liquid-glass/glass-layer"
import { AppGlassBar, AppGlassCircle, AppTabs, AppTabsList, AppTabsTrigger } from "@workspace/ui/predict/app/app-glass"
import { AppField, AppFieldLabel, AppInput } from "@workspace/ui/predict/app/app-field"
import { BackButton, PageLead, PageTitle, StatusBar, VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { ClinicianRow, ClinicianSection } from "@workspace/ui/predict/app/clinician"
import { ChevronRightIcon, ClockIcon, GridIcon, PredictMark } from "@workspace/ui/predict/app/icons"
import { IconTile, PersonAvatar } from "@workspace/ui/predict/app/person-avatar"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"

// Shared parts of the "Proposed Doctor" frames (batch b01): the clinician dock,
// the page with Dr. Manoj's greeting or the back button, the glass cards every
// page sits in, the patient tabs and bar, and the sign-in layout.

const pillShadow = "shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]"

/* -------------------------------------------------------------------------- */
/* Dock                                                                        */
/* -------------------------------------------------------------------------- */

/** The clinician dock: everything, then History and the violet Patient pill, then Ask PREDICT. */
export function DoctorDock() {
  return (
    <nav
      aria-label="Main"
      className="absolute bottom-5 left-1/2 z-40 flex h-[60px] w-[311px] -translate-x-1/2 items-center justify-between"
    >
      <AppGlassCircle aria-label="Everything" className="bg-white/90 dark:bg-white/10">
        <GridIcon />
      </AppGlassCircle>

      <AppGlassBar className="flex h-[60px] w-[181px] items-center justify-center gap-[5px] bg-white/90 pr-3.5 pl-3 dark:bg-white/10">
        <button
          type="button"
          aria-label="History"
          className="flex h-10 items-center justify-center rounded-full px-4 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <ClockIcon />
        </button>
        <button
          type="button"
          aria-current="page"
          data-glass-host=""
          className={cn(
            "relative flex h-12 items-center justify-center gap-1 rounded-full bg-brand px-[18px] text-base leading-6 text-white outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
            pillShadow
          )}
        >
          <GlassLayer material="tinted" />
          <span className="relative">Patient</span>
          <UsersRoundIcon className="relative size-5" strokeWidth={1.75} />
        </button>
      </AppGlassBar>

      <AppGlassCircle aria-label="Ask PREDICT" className="bg-white/90 dark:bg-white/10">
        <PredictMark className="h-[20px] w-[18px] text-foreground" />
      </AppGlassCircle>
    </nav>
  )
}

/* -------------------------------------------------------------------------- */
/* Page                                                                        */
/* -------------------------------------------------------------------------- */

/** The 60px photo at the top right. */
export function DoctorPhoto() {
  return (
    <PersonAvatar
      name="Dr. Manoj"
      src={APP_ASSETS.avatarRohan}
      size="lg"
      className="absolute top-[51px] right-[47px] z-20"
    />
  )
}

/**
 * A clinician page: the violet band and the dock at the bottom; at the top
 * either Dr. Manoj's greeting or the back button, with the photo. `children`
 * scroll in a column that starts at `top`.
 */
export function DoctorScene({
  header,
  top,
  fade = false,
  initialScroll = 0,
  children,
}: {
  header: "greeting" | "back"
  /** Where the column starts, in px from the top of the screen. */
  top: number
  /** White fade under the header, for a page scrolled under it. */
  fade?: boolean
  /** Start scrolled down by this many px. */
  initialScroll?: number
  children: React.ReactNode
}) {
  const scrollRef = React.useRef<HTMLDivElement>(null)
  React.useLayoutEffect(() => {
    if (scrollRef.current && initialScroll) scrollRef.current.scrollTop = initialScroll
  }, [initialScroll])

  return (
    <Screen>
      <VioletBackdrop variant="fade" fadeHeight={100} />
      <div
        ref={scrollRef}
        className="absolute inset-0 z-10 flex flex-col items-center gap-3 overflow-y-auto pb-[120px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ paddingTop: top }}
      >
        {children}
      </div>
      {fade ? (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[216px] bg-linear-to-b from-background from-60% to-transparent"
        />
      ) : null}
      {header === "greeting" ? (
        <div className="absolute top-[51px] left-[47px] z-20 flex flex-col">
          <p className="text-base leading-none text-foreground">Good Morning,</p>
          <h1 className="-ms-0.5 mt-px text-[36px] leading-[1.2] text-foreground">Dr. Manoj</h1>
        </div>
      ) : (
        <BackButton className="absolute top-[59px] left-[37px] z-20 size-11" />
      )}
      <DoctorPhoto />
      <DoctorDock />
    </Screen>
  )
}

/** The glass card a clinician page sits in: 346 wide, 32px corners, the violet inner glow. */
export function DoctorCard({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof GlassCard>, "children"> & { children: React.ReactNode }) {
  return (
    <GlassCard
      tint={0.55}
      className={cn(
        "relative flex w-[346px] shrink-0 flex-col items-stretch gap-3 rounded-[32px] bg-lavender/20 p-6",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_30px_rgb(66_0_128/0.2)]"
      />
      {children}
    </GlassCard>
  )
}

/** A list inside a card: rows from the clinician kit go in here. */
export function CardList({ className, ...props }: React.ComponentProps<"div">) {
  return <div role="list" className={cn("flex w-full flex-col gap-1.5", className)} {...props} />
}

/** The 30px heading and grey lead of a page card ("After the visit"). */
export function CardTitle({ title, lead }: { title: React.ReactNode; lead?: React.ReactNode }) {
  return (
    <>
      <h1 className="text-[30px] leading-9 font-medium text-foreground">{title}</h1>
      {lead ? <p className="text-[15px] leading-[21px] text-subtle">{lead}</p> : null}
    </>
  )
}

/** A 17px title and a 14px paragraph ("What Rohan reads"). */
export function CardNote({
  title,
  tone = "default",
  children,
}: {
  title: React.ReactNode
  tone?: "default" | "subtle"
  children: React.ReactNode
}) {
  return (
    <>
      <h2 className="text-[17px] leading-[1.2] font-medium text-foreground">{title}</h2>
      <p className={cn("text-sm leading-5", tone === "subtle" ? "text-subtle" : "text-foreground")}>{children}</p>
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* Patients                                                                    */
/* -------------------------------------------------------------------------- */

/** "All patients 56", Add new and the search pill. `children` go under the search. */
export function AllPatientsCard({
  query,
  placeholder = "Search patients",
  children,
}: {
  query?: string
  placeholder?: string
  children?: React.ReactNode
}) {
  return (
    <DoctorCard>
      <div className="flex items-center justify-between">
        <div className="flex flex-col text-foreground">
          <p className="text-base leading-5">All patients</p>
          <p className="text-[44px] leading-[50px] tabular-nums">56</p>
        </div>
        <PredictButton size="md" className="h-11 gap-1 pr-[22px] pl-4 text-sm">
          <PlusIcon className="size-[18px]" />
          Add new
        </PredictButton>
      </div>
      <label className="relative flex h-[42px] w-full items-center rounded-full border border-black/8 bg-white/70 dark:border-white/15 dark:bg-white/10">
        <SearchIcon aria-hidden className="pointer-events-none absolute start-4 size-[18px] text-subtle" />
        <input
          type="search"
          aria-label="Search patients"
          defaultValue={query}
          placeholder={placeholder}
          className="h-full w-full rounded-full bg-transparent ps-11 pe-4 text-sm text-foreground outline-none placeholder:text-subtle focus-visible:ring-2 focus-visible:ring-brand/30"
        />
      </label>
      {children}
    </DoctorCard>
  )
}

/** A small lavender tag at the end of a patient row ("active"). */
export function PatientTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex h-6 shrink-0 items-center rounded-full bg-lavender px-3 text-xs leading-4 text-foreground">
      {children}
    </span>
  )
}

/** A row in My patients: 48px photo, 19px name, the small facts line, a tag and the chevron. */
export function PatientListRow({
  name,
  facts,
  tag,
  src,
}: {
  name: string
  facts: string
  tag: string
  src?: string
}) {
  const initials = name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
  return (
    <div role="listitem" className="contents">
      <button
        type="button"
        className="flex h-14 w-full items-center justify-between gap-3 rounded-[20px] text-start outline-none transition-colors hover:bg-white/40 focus-visible:ring-2 focus-visible:ring-brand/40 dark:hover:bg-white/5"
      >
        <span className="flex min-w-0 items-center gap-3">
          {src ? (
            <PersonAvatar name={name} src={src} className="size-12" />
          ) : (
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-black/8 bg-lavender text-[17px] leading-6 text-foreground dark:border-white/15">
              {initials}
            </span>
          )}
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-[19px] leading-[22px] text-foreground">{name}</span>
            <span className="text-[11px] leading-4 text-subtle">{facts}</span>
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-1.5">
          <PatientTag>{tag}</PatientTag>
          <ChevronRightIcon className="size-[18px] text-foreground" />
        </span>
      </button>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Patient                                                                     */
/* -------------------------------------------------------------------------- */

export type PatientTab = "overview" | "plan" | "data" | "messages"

const tabs: { value: PatientTab; label: string }[] = [
  { value: "overview", label: "Overview" },
  { value: "plan", label: "Plan" },
  { value: "data", label: "Data" },
  { value: "messages", label: "Messages" },
]

/** Overview, Plan, Data, Messages: a white pill with the travelling glass lens. */
export function PatientTabs({ value }: { value: PatientTab }) {
  return (
    <AppTabs defaultValue={value} className="w-[311px] shrink-0">
      <AppTabsList className="flex h-10 w-full gap-0.5 rounded-full border border-[#dedede] bg-background p-1 dark:border-white/15">
        {tabs.map((tab) => (
          <AppTabsTrigger
            key={tab.value}
            value={tab.value}
            className="h-[31px] flex-1 rounded-full px-0 text-sm leading-5 text-foreground/60 data-active:text-white"
          >
            {tab.label}
          </AppTabsTrigger>
        ))}
      </AppTabsList>
    </AppTabs>
  )
}

/** Rohan's bar under the tabs: photo, name and the more menu. */
export function PatientBar() {
  return (
    <div className="flex h-[65px] w-[345px] shrink-0 items-center gap-2.5 rounded-[24px] bg-lavender ps-[15px] pe-3">
      <PersonAvatar name="Rohan K." src={APP_ASSETS.avatarRohan} size="md" />
      <span className="flex-1 text-base leading-5 text-foreground">Rohan K.</span>
      <button
        type="button"
        aria-label="More for Rohan K."
        className="flex size-10 items-center justify-center rounded-full text-brand outline-none hover:bg-white/40 focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary"
      >
        <EllipsisVerticalIcon className="size-6" />
      </button>
    </div>
  )
}

/** The page of a patient: tabs at y = 141, Rohan's bar, then the cards. */
export function PatientScene({ tab, children }: { tab: PatientTab; children: React.ReactNode }) {
  return (
    <DoctorScene header="back" top={141}>
      <PatientTabs value={tab} />
      <div className="h-1 shrink-0" />
      <PatientBar />
      <div className="h-1 shrink-0" />
      {children}
    </DoctorScene>
  )
}

/* -------------------------------------------------------------------------- */
/* Sign in                                                                     */
/* -------------------------------------------------------------------------- */

/** The sign-in layout: status bar, the mark, the title and lead, the violet glow. */
export function SignInScene({
  title,
  lead,
  children,
}: {
  title: React.ReactNode
  lead: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <Screen>
      <VioletBackdrop variant="glow" />
      <StatusBar />
      <div className="relative z-10 flex flex-1 flex-col items-center">
        <PredictMark className="mt-[82px] text-brand dark:text-primary" />
        <PageTitle className="mt-[69px] w-[290px] text-center">{title}</PageTitle>
        <PageLead className="mt-[16px] w-[290px] text-center leading-[1.2]">{lead}</PageLead>
        {children}
      </div>
    </Screen>
  )
}

/** A labelled 290px pill field of the sign-in form. */
export function SignInField({
  label,
  ...props
}: React.ComponentProps<typeof AppInput> & { label: string }) {
  return (
    <AppField className="w-[290px]">
      <AppFieldLabel>{label}</AppFieldLabel>
      <AppInput {...props} />
    </AppField>
  )
}

/* -------------------------------------------------------------------------- */
/* Report                                                                      */
/* -------------------------------------------------------------------------- */

function ReportMarkers() {
  return (
    <>
      <ClinicianRow title="LDL" description="Above the lab’s range" meta="102 mg/dL" />
      <ClinicianRow title="Ferritin" description="Waiting, unit unclear" meta="88" />
      <ClinicianSection>Changed since Jun 2026</ClinicianSection>
      <ClinicianRow
        title="Vitamin D"
        description="18 in Jun 2026. In the lab’s range 30 to 100, near the low limit"
        meta="31 ng/mL"
      />
    </>
  )
}

/**
 * The 12 Nov report from Apollo Diagnostics: the heading card, what is above
 * or waiting, then every marker and the original PDF. `scrolled` starts the
 * page scrolled down to Mark as reviewed.
 */
export function ReportPage({ scrolled = false }: { scrolled?: boolean }) {
  const reportIcon = (
    <IconTile>
      <FileTextIcon strokeWidth={1.75} />
    </IconTile>
  )
  return (
    <DoctorScene header="back" top={138} fade={scrolled} initialScroll={scrolled ? 450 : 0}>
      <DoctorCard>
        <CardTitle
          title="Apollo Diagnostics, 12 Nov 2026"
          lead="Rohan K. 24 markers: 22 in the lab’s range, 1 above, 1 waiting."
        />
      </DoctorCard>
      <DoctorCard>
        <CardList>
          <ClinicianSection>1 above, 1 waiting</ClinicianSection>
          <ReportMarkers />
        </CardList>
      </DoctorCard>
      <DoctorCard>
        <CardList>
          <ClinicianRow leading={reportIcon} title="All 24 markers" description="HDL 54, triglycerides 118 and 19 more" />
          <ClinicianRow leading={reportIcon} title="Original report" description="PDF from the lab" />
          <ReportMarkers />
        </CardList>
        {scrolled ? <PredictButton block>Mark as reviewed</PredictButton> : null}
      </DoctorCard>
    </DoctorScene>
  )
}
