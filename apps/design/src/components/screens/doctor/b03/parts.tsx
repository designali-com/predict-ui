"use client"

import * as React from "react"
import { Switch, SwitchThumb } from "@ui-sdk/react/switch"
import { ChevronRight, FileText, MoreVertical, Pill, Plus, Search, ShieldCheck, UserRound, Users } from "lucide-react"

import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { GlassLayer } from "@workspace/ui/components/liquid-glass/glass-layer"
import { cn } from "@workspace/ui/lib/utils"
import { AppGlassBar, AppGlassCircle, AppTabs, AppTabsList, AppTabsTrigger } from "@workspace/ui/predict/app/app-glass"
import { BackButton, VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import {
  ChoiceChip,
  ChoiceGroup,
  ClinicianDivider,
  ClinicianInput,
  ClinicianRow,
  MetricRow,
  StatusChip,
  type ClinicianRowProps,
} from "@workspace/ui/predict/app/clinician"
import { ClockIcon, GridIcon, PredictMark } from "@workspace/ui/predict/app/icons"
import { ProgressGlyph, RangeDotsGlyph } from "@workspace/ui/predict/app/metric-charts"
import { IconTile, PersonAvatar } from "@workspace/ui/predict/app/person-avatar"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import { GlassSurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"

// Shared parts of the "Proposed Doctor" pages in this batch: the clinician page
// chrome (back button or greeting, the 60px photo, the dock with "Patient"),
// the patient's tabs and name banner, the 346px glass panels, their rows and
// small pill fields, the frosted sheet that rises over a page, and the dark
// toast that reports a change.

/* -------------------------------------------------------------------------- */
/* Page chrome                                                                 */
/* -------------------------------------------------------------------------- */

/** The clinician dock: everything menu, the history / Patient switch, Ask PREDICT. */
function ClinicianDock() {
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
          className="relative flex h-12 items-center justify-center gap-1 rounded-full bg-brand px-[18px] text-base leading-6 text-white shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)] outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <GlassLayer material="tinted" />
          <span>Patient</span>
          <Users className="size-5" aria-hidden="true" />
        </button>
      </AppGlassBar>
      <AppGlassCircle aria-label="Ask PREDICT" className="bg-white/90 dark:bg-white/10">
        <PredictMark className="h-[20px] w-[18px] text-foreground" />
      </AppGlassCircle>
    </nav>
  )
}

/** The clinician's own photo at the top right (Figma uses Rohan's portrait). */
function TopAvatar() {
  return (
    <PersonAvatar
      name="Dr. Manoj"
      src={APP_ASSETS.avatarRohan}
      size="lg"
      className="absolute top-[51px] left-[295px] z-20"
    />
  )
}

/**
 * A clinician page: content scrolls from `top`, the back button (or a greeting)
 * and the photo sit over it, the dock floats on the violet band.
 */
function DoctorScreen({
  children,
  overlay,
  greeting = false,
  top = 139,
  gap = 16,
}: {
  children: React.ReactNode
  /** Drawn over the page, outside the scroll (a sheet, a toast). */
  overlay?: React.ReactNode
  /** The home header ("Good Morning, Dr. Manoj") instead of the back button. */
  greeting?: boolean
  top?: number
  gap?: number
}) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" />
      <div
        className="absolute inset-0 z-10 flex flex-col items-center overflow-y-auto pb-[120px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ paddingTop: top, gap }}
      >
        {children}
      </div>
      {greeting ? (
        <header className="absolute top-[51px] left-[45px] z-20 text-foreground">
          <p className="text-base leading-[1.2]">Good Morning,</p>
          <h1 className="text-[36px] leading-[1.2]">Dr. Manoj</h1>
        </header>
      ) : (
        <BackButton className="absolute top-[59px] left-[37px] z-20 size-11" />
      )}
      <TopAvatar />
      <ClinicianDock />
      {overlay}
    </Screen>
  )
}

/* -------------------------------------------------------------------------- */
/* Patient header                                                              */
/* -------------------------------------------------------------------------- */

type PatientTab = "overview" | "plan" | "data" | "messages"

/** Overview / Plan / Data / Messages, the selection travelling as a glass lens. */
function PatientTabs({ value }: { value: PatientTab }) {
  return (
    <AppTabs defaultValue={value} className="w-[311px] shrink-0">
      <AppTabsList className="flex h-10 w-full items-center gap-0 rounded-full border border-[#dedede] bg-background p-1 dark:border-white/15">
        {(
          [
            ["overview", "Overview"],
            ["plan", "Plan"],
            ["data", "Data"],
            ["messages", "Messages"],
          ] as const
        ).map(([tab, label]) => (
          <AppTabsTrigger
            key={tab}
            value={tab}
            className="h-[31px] flex-1 rounded-full px-0 text-sm leading-5 text-foreground/60 data-active:text-white"
          >
            {label}
          </AppTabsTrigger>
        ))}
      </AppTabsList>
    </AppTabs>
  )
}

/** The lavender banner with the patient's photo, name and the "more" button. */
function PatientBanner({ name = "Rohan K." }: { name?: string }) {
  return (
    <div className="flex h-[65px] w-[345px] shrink-0 items-center gap-[11px] rounded-[24px] bg-lavender ps-[15px] pe-3">
      <PersonAvatar name={name} src={APP_ASSETS.avatarRohan} />
      <p className="flex-1 text-base leading-5 text-foreground">{name}</p>
      <button
        type="button"
        aria-label="More"
        className="flex size-10 items-center justify-center rounded-full text-brand outline-none hover:bg-white/40 focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary"
      >
        <MoreVertical className="size-6" aria-hidden="true" />
      </button>
    </div>
  )
}

/** Tabs and banner at the top of a patient. */
function PatientHeader({ tab }: { tab: PatientTab }) {
  return (
    <>
      <div className="mt-0.5">
        <PatientTabs value={tab} />
      </div>
      <PatientBanner />
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* Panels and rows                                                             */
/* -------------------------------------------------------------------------- */

/** The 346px glass panel content sits on: 32px corners, 24px in. */
function Panel({ className, ...props }: React.ComponentProps<typeof GlassSurfaceCard>) {
  return (
    <GlassSurfaceCard
      className={cn("w-[346px] shrink-0 gap-3 rounded-[32px] p-6", className)}
      {...props}
    />
  )
}

/** 30px medium title and its grey line at the top of a panel ("Medicines"). */
function PanelTitle({ title, lead }: { title: React.ReactNode; lead?: React.ReactNode }) {
  return (
    <>
      <h1 className="text-[30px] leading-9 font-medium text-foreground">{title}</h1>
      {lead ? <p className="text-[15px] leading-[21px] text-subtle">{lead}</p> : null}
    </>
  )
}

/** Violet 13px label over a run of rows ("Active", "Quick"). */
function RowGroupLabel({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <h2
      className={cn("px-3 py-2.5 text-[13px] leading-[1.25] font-medium text-brand dark:text-primary", className)}
      {...props}
    />
  )
}

/** A row in a panel: the lavender icon tile, a title and grey line, an optional value. */
function Row({
  icon,
  plain = false,
  className,
  ...props
}: Omit<ClinicianRowProps, "leading"> & {
  icon?: React.ReactNode
  /** A regular-weight title, as in the sheets ("Export PDF"). */
  plain?: boolean
}) {
  return (
    <ClinicianRow
      leading={icon ? <IconTile>{icon}</IconTile> : undefined}
      className={cn(plain && "[&>span:nth-child(2)>span:first-child]:font-normal", className)}
      {...props}
    />
  )
}

/** A column of rows with hairlines between them. */
function RowList({
  label,
  divided = false,
  children,
  className,
}: {
  label: string
  divided?: boolean
  children: React.ReactNode
  className?: string
}) {
  const items = React.Children.toArray(children)
  return (
    <div role="list" aria-label={label} className={cn("flex w-full flex-col gap-1", className)}>
      {items.map((child, index) => (
        <React.Fragment key={index}>
          {divided && index > 0 ? <ClinicianDivider className="bg-[#dadada] dark:bg-white/15" /> : null}
          {child}
        </React.Fragment>
      ))}
    </div>
  )
}

/** A solid lavender card of plain words ("What changed", "Rohan K."). */
function WordsCard({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="flex w-full flex-col gap-1 rounded-[24px] bg-lavender p-[18px] text-foreground">
      <h3 className="text-[17px] leading-[1.2] font-medium">{title}</h3>
      <p className="text-sm leading-5 text-subtle">{children}</p>
    </section>
  )
}

/** The lavender second action with violet text ("Cancel", "Save draft"). */
function SoftAction({ className, ...props }: React.ComponentProps<typeof PredictButton>) {
  return <PredictButton variant="accent" size="lg" block className={cn("text-sm leading-5", className)} {...props} />
}

/** The violet main action. */
function MainAction({ className, ...props }: React.ComponentProps<typeof PredictButton>) {
  return <PredictButton size="lg" block className={className} {...props} />
}

/** The red action ("Remove", "Sign out"). */
function DangerAction({ className, ...props }: React.ComponentProps<typeof PredictButton>) {
  return (
    <PredictButton
      variant="destructive"
      size="lg"
      block
      className={cn("bg-[#e62a3b] hover:bg-[#e62a3b]/90", className)}
      {...props}
    />
  )
}

/* -------------------------------------------------------------------------- */
/* Fields                                                                      */
/* -------------------------------------------------------------------------- */

/** A 13px label over a small tinted pill input ("Dose", "Unit"). */
function PillField({
  label,
  tall = false,
  className,
  ...props
}: React.ComponentProps<typeof ClinicianInput> & { label: string; tall?: boolean }) {
  const id = React.useId()
  return (
    <div className={cn("flex min-w-0 flex-1 flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-[13px] leading-[1.25] font-medium text-subtle">
        {label}
      </label>
      <ClinicianInput
        id={id}
        className={cn(
          "rounded-full border-[#dadada] px-4 text-base",
          tall ? "h-[52px]" : "h-[34px]"
        )}
        {...props}
      />
    </div>
  )
}

/** A choice row with 28px pills ("How often", "Days", "This is a"). */
function PillChoices({
  label,
  options,
  value,
  compact = false,
}: {
  label: string
  options: string[]
  value: string
  compact?: boolean
}) {
  return (
    <ChoiceGroup label={label} defaultValue={[value]} className="[&>p]:text-[13px]">
      {options.map((option) => (
        <ChoiceChip
          key={option}
          value={option}
          className={cn("h-7 py-0 leading-[1.25] dark:bg-transparent", compact ? "px-[11px]" : "px-3.5")}
        >
          {option}
        </ChoiceChip>
      ))}
    </ChoiceGroup>
  )
}

/** The dose and timing form of "Vitamin B12". */
function DoseForm({ needsFixing = false }: { needsFixing?: boolean }) {
  return (
    <>
      <PanelTitle title="Vitamin B12" lead="Supplement" />
      <div className="flex w-full gap-2">
        <PillField label="Dose" placeholder="Required" aria-invalid={needsFixing || undefined} required />
        <PillField label="Unit" defaultValue="mcg" />
        <PillField label="Form" defaultValue="Tablet" />
      </div>
      <PillChoices label="How often" options={["Every day", "Set days", "When needed"]} value="Set days" />
      <PillChoices label="Days" options={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]} value="Sun" compact />
      <div className="flex w-full gap-2">
        <PillField label="Dose 1" defaultValue="After breakfast" />
        <PillField label="Time" defaultValue="08:30" />
      </div>
      {needsFixing ? <SoftAction>Add a dose time</SoftAction> : null}
      <div className="flex w-full gap-2">
        <PillField label="Course, days" placeholder="Ongoing" />
        <PillField label="Instructions" placeholder="Optional" />
      </div>
      <MainAction>Add to draft</MainAction>
    </>
  )
}

/** The PREDICT switch with its label ("Asked about allergies"). */
function SwitchRow({
  title,
  description,
  defaultChecked,
}: {
  title: React.ReactNode
  description?: React.ReactNode
  defaultChecked?: boolean
}) {
  return (
    <label className="flex w-full cursor-pointer items-center gap-3 px-2 py-3">
      <span className="flex min-w-0 flex-1 flex-col text-foreground">
        <span className="text-base font-medium">{title}</span>
        {description ? <span className="text-sm text-subtle">{description}</span> : null}
      </span>
      <Switch
        defaultChecked={defaultChecked}
        className="relative inline-flex h-[26px] w-[48.5px] shrink-0 items-center rounded-full border border-transparent bg-[#808085] shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/40 data-checked:bg-brand dark:bg-white/25 dark:data-checked:bg-primary"
      >
        <SwitchThumb className="block size-6 rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.2)] transition-[translate] duration-200 data-checked:translate-x-[22.5px] rtl:data-checked:-translate-x-[22.5px]" />
      </Switch>
    </label>
  )
}

/* -------------------------------------------------------------------------- */
/* Overlays                                                                    */
/* -------------------------------------------------------------------------- */

/** The frosted sheet that rises over a page: full width, 40px corners, the violet handle. */
function GlassSheet({
  label,
  height,
  className,
  children,
}: {
  label: string
  height: number
  className?: string
  children: React.ReactNode
}) {
  return (
    <section
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="absolute inset-x-0 bottom-0 z-50"
      style={{ height }}
    >
      <GlassCard
        tint={0.82}
        blur={18}
        className={cn(
          "flex h-full w-full flex-col gap-[15px] rounded-[40px] px-[30px] py-5 text-foreground shadow-[inset_0_0_30px_rgb(66_0_128/0.2)]",
          className
        )}
      >
        <span aria-hidden="true" className="mx-auto h-[7px] w-[149px] shrink-0 rounded-full bg-brand/50" />
        {children}
      </GlassCard>
    </section>
  )
}

/** Title and grey line of a sheet ("Share or export"). */
function SheetHeading({
  title,
  lead,
  size = "md",
}: {
  title: React.ReactNode
  lead?: React.ReactNode
  size?: "md" | "lg"
}) {
  return (
    <>
      <h2 className={cn("font-medium text-foreground", size === "lg" ? "text-[30px] leading-9" : "text-2xl leading-[1.2]")}>
        {title}
      </h2>
      {lead ? <p className="text-[15px] leading-[21px] text-subtle">{lead}</p> : null}
    </>
  )
}

/** The deep violet frosted toast that reports a change ("Issued. …"). */
function DarkToast({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "absolute left-6 z-50 flex w-[354px] items-center overflow-hidden rounded-[26px] border-[1.25px] border-white/85 bg-[linear-gradient(rgb(235_229_255/0.2),rgb(235_229_255/0.2)),linear-gradient(rgb(51_0_102/0.6),rgb(51_0_102/0.6))] py-2.5 pr-3 pl-[18px] text-base leading-[1.25] font-medium text-white shadow-[inset_0_0_30px_rgb(66_0_128/0.2),0_14px_36px_rgb(20_0_56/0.38)] backdrop-blur-xl dark:border-white/25",
        className
      )}
    >
      {children}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Overview and home content                                                   */
/* -------------------------------------------------------------------------- */

/** The patient's Overview: the report waiting, the visit page, and today's readings. */
function OverviewPanels({ visitPage = false }: { visitPage?: boolean }) {
  return (
    <>
      <Panel className="gap-3">
        <RowList label="Waiting for you">
          <Row
            static
            icon={<FileText aria-hidden="true" />}
            title="12 Nov report"
            description="Apollo Diagnostics. Waiting 13 days"
          />
          {visitPage ? (
            <Row icon={<UserRound aria-hidden="true" />} title="Page for your visit" description="Shared by Rohan" />
          ) : null}
        </RowList>
      </Panel>
      <Panel>
        <div role="list" aria-label="Readings" className="flex w-full flex-col gap-3">
          <MetricRow
            glyph={<RangeDotsGlyph values={[0.5, 0.6, 0.4, 0.55, 0.5]} />}
            title="Resting heart rate"
            description="Inside their usual so far"
            value="58"
            unit="bpm"
          />
          <MetricRow
            glyph={<ProgressGlyph value={43 / 56} usual={48.25 / 56} />}
            title="Sleep"
            description="40 min under their usual"
            value="7 h 40 m"
          />
          <div role="listitem" className="flex w-full items-center gap-2.5 px-3 py-3.5">
            <p className="flex-1 text-base font-medium text-foreground">Vitamin D</p>
            <p className="text-[15px] whitespace-nowrap text-subtle">31 ng/mL</p>
            <StatusChip className="w-[95px]">Was 18</StatusChip>
          </div>
        </div>
        <MainAction>Review the report</MainAction>
      </Panel>
    </>
  )
}

/** "All patients 56 / Add new / Search patients" at the top of home. */
function AllPatientsPanel() {
  return (
    <Panel>
      <div className="flex w-full items-center justify-between">
        <div className="flex flex-col text-foreground">
          <p className="text-base leading-5">All patients</p>
          <p className="text-[44px] leading-[50px] tabular-nums">56</p>
        </div>
        <PredictButton size="md" className="h-11 gap-1 pr-[22px] pl-4 text-sm">
          <Plus className="size-[18px]" aria-hidden="true" />
          Add new
        </PredictButton>
      </div>
      <SearchPill placeholder="Search patients" />
    </Panel>
  )
}

/** The white search pill ("Search patients", "vita"). */
function SearchPill({ placeholder, defaultValue }: { placeholder?: string; defaultValue?: string }) {
  return (
    <div className="relative w-full">
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute start-4 top-1/2 size-[18px] -translate-y-1/2 text-subtle"
      />
      <ClinicianInput
        type="search"
        aria-label={placeholder ?? "Search"}
        placeholder={placeholder}
        defaultValue={defaultValue}
        className="h-[42px] rounded-full border-black/8 bg-white/70 ps-11 text-sm dark:bg-white/10"
      />
    </div>
  )
}

/** "Active": Vitamin D, Magnesium, GLP-1, and any just issued. */
function ActiveMedicines({ extra = false }: { extra?: boolean }) {
  return (
    <>
      <RowGroupLabel>Active</RowGroupLabel>
      <ClinicianDivider className="bg-[#dadada] dark:bg-white/15" />
      <RowList label="Active" divided>
        <Row
          icon={<Pill aria-hidden="true" />}
          title="Vitamin D"
          description="60,000 IU weekly, prescribed by Dr. Mehta"
          meta="Stop"
          chevron={false}
        />
        <Row static icon={<Pill aria-hidden="true" />} title="Magnesium" description="Started by Rohan" />
        <Row static icon={<Pill aria-hidden="true" />} title="GLP-1" description="Started by Rohan, week 2" />
        {extra ? (
          <Row
            icon={<Pill aria-hidden="true" />}
            title="Vitamin B12"
            description="Sun, ongoing. By you"
            meta="Stop"
            chevron={false}
          />
        ) : null}
      </RowList>
    </>
  )
}

/** Home: All patients, Urgent tasks, My patients. */
function HomePanels() {
  return (
    <>
      <AllPatientsPanel />
      <Panel>
        <div role="list" aria-label="Urgent tasks">
          <Row
            static
            icon={<ShieldCheck aria-hidden="true" />}
            title="Urgent tasks"
            description="None in your inbox"
            className="py-0"
          />
        </div>
      </Panel>
      <MyPatientsPanel />
    </>
  )
}

const PATIENTS = [
  { name: "Usha Sethi", meta: "39 · F · 2L · 42 days", tag: "active", src: APP_ASSETS.avatarRohan },
  { name: "Suresh Sharma", meta: "52 · M · 4L · 21 days", tag: "active", src: "/app/doctor/b03/avatar-suresh.png" },
  { name: "Anjali Bansal", meta: "48 · F · 2L · 42 days", tag: "Medicine", src: "/app/doctor/b03/avatar-anjali.png" },
  { name: "Vivaan Mehta", meta: "35 · M · 4L · 21 days", tag: "completed", src: "/app/doctor/b03/avatar-vivaan.png" },
  { name: "Rakesh Kumar", meta: "61 · M · 2L · 30 days", tag: "active", initials: "RK" },
] as const

/** "My patients · Active 38" and the patient rows. */
function MyPatientsPanel() {
  return (
    <Panel>
      <div className="flex w-full items-center justify-between">
        <h2 className="text-base leading-5 text-foreground">My patients</h2>
        <p className="text-xs leading-4 text-subtle">Active 38</p>
      </div>
      <div role="list" aria-label="My patients" className="flex w-full flex-col gap-3">
        {PATIENTS.map((patient) => (
          <div role="listitem" key={patient.name} className="contents">
            <button type="button" className="flex h-14 w-full items-center justify-between rounded-[20px] text-start outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
              <span className="flex items-center gap-3">
                {"initials" in patient ? (
                  <span className="flex size-12 items-center justify-center rounded-full border border-black/8 bg-lavender text-[17px] leading-6 text-foreground">
                    {patient.initials}
                  </span>
                ) : (
                  <PersonAvatar name={patient.name} src={patient.src} className="size-12" />
                )}
                <span className="flex flex-col">
                  <span className="text-[19px] leading-[22px] text-foreground">{patient.name}</span>
                  <span className="text-[11px] leading-4 text-subtle">{patient.meta}</span>
                </span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="flex h-6 items-center rounded-full bg-lavender px-3 text-xs leading-4 text-foreground">
                  {patient.tag}
                </span>
                <ChevronRight className="size-[18px] text-foreground" aria-hidden="true" />
              </span>
            </button>
          </div>
        ))}
      </div>
    </Panel>
  )
}

export {
  ActiveMedicines,
  AllPatientsPanel,
  ClinicianDock,
  DangerAction,
  DarkToast,
  DoctorScreen,
  DoseForm,
  GlassSheet,
  HomePanels,
  MainAction,
  MyPatientsPanel,
  OverviewPanels,
  Panel,
  PanelTitle,
  PatientBanner,
  PatientHeader,
  PatientTabs,
  PillChoices,
  PillField,
  Row,
  RowGroupLabel,
  RowList,
  SearchPill,
  SheetHeading,
  SoftAction,
  SwitchRow,
  WordsCard,
  type PatientTab,
}
