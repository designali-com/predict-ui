"use client"

import * as React from "react"
import { Switch, SwitchThumb } from "@ui-sdk/react/switch"
import { EllipsisVertical, Plus, SendHorizontal, Users } from "lucide-react"

import { GlassLayer } from "@workspace/ui/components/liquid-glass/glass-layer"
import { GlassTabs } from "@workspace/ui/components/liquid-glass/glass-tabs"
import { cn } from "@workspace/ui/lib/utils"
import { AppGlassBar, AppGlassCircle } from "@workspace/ui/predict/app/app-glass"
import { AppField, AppFieldLabel, AppInput } from "@workspace/ui/predict/app/app-field"
import { BackButton, TopBar, VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { ClinicianRow, ClinicianSection, MetricRow, StatusChip } from "@workspace/ui/predict/app/clinician"
import { AppToast } from "@workspace/ui/predict/app/confirmation"
import { ClockIcon, GridIcon, PredictMark } from "@workspace/ui/predict/app/icons"
import { ProgressGlyph, RangeDotsGlyph } from "@workspace/ui/predict/app/metric-charts"
import { PersonAvatar } from "@workspace/ui/predict/app/person-avatar"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import { GlassSurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"

// Shared parts of the "Proposed Doctor" frames in this batch: a clinician page
// (back, the clinician's photo, glass cards, the Today / Patient dock), the
// patient's Overview / Plan / Data / Messages tabs, the Rohan K. strip, form
// fields, the report's marker rows, message bubbles and the glass sheet.

/* -------------------------------------------------------------------------- */
/* Dock                                                                        */
/* -------------------------------------------------------------------------- */

type DoctorTab = "today" | "patients"

const pillClass =
  "relative flex h-12 items-center justify-center gap-1 rounded-full bg-brand px-[18px] text-base leading-6 text-white shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)] outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
const iconClass =
  "flex h-10 items-center justify-center rounded-full px-4 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-brand/40 [&_svg]:size-5"

/** The clinician's dock: everything, Today and Patient, Ask PREDICT. */
function DoctorDock({ active = "patients" }: { active?: DoctorTab }) {
  const [tab, setTab] = React.useState<DoctorTab>(active)
  const items: { value: DoctorTab; label: string; icon: React.ReactNode }[] = [
    { value: "today", label: "Today", icon: <ClockIcon /> },
    { value: "patients", label: "Patient", icon: <Users aria-hidden="true" strokeWidth={1.5} /> },
  ]
  return (
    <nav
      aria-label="Main"
      className="absolute bottom-5 left-1/2 z-40 flex h-[60px] w-[311px] -translate-x-1/2 items-center justify-between"
    >
      <AppGlassCircle aria-label="Everything" className="bg-white/90 dark:bg-white/10">
        <GridIcon />
      </AppGlassCircle>
      <AppGlassBar className="flex h-[60px] w-[181px] items-center justify-center gap-[5px] bg-white/90 pr-3.5 pl-3 dark:bg-white/10">
        {items.map((item) => {
          const selected = tab === item.value
          return (
            <button
              key={item.value}
              type="button"
              aria-label={item.label}
              aria-current={selected ? "page" : undefined}
              data-glass-host={selected ? "" : undefined}
              onClick={() => setTab(item.value)}
              className={selected ? pillClass : iconClass}
            >
              {selected ? <GlassLayer material="tinted" /> : null}
              {selected ? <span className="relative">{item.label}</span> : null}
              <span className="relative flex [&_svg]:size-5">{item.icon}</span>
            </button>
          )
        })}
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

type PatientTab = "overview" | "plan" | "data" | "messages"

const PATIENT_TABS = [
  { value: "overview", label: "Overview" },
  { value: "plan", label: "Plan" },
  { value: "data", label: "Data" },
  { value: "messages", label: "Messages" },
] as const

/** Overview / Plan / Data / Messages, the choice a violet glass pill. */
function PatientTabs({ defaultValue }: { defaultValue: PatientTab }) {
  const [value, setValue] = React.useState<PatientTab>(defaultValue)
  return (
    <GlassTabs
      aria-label="Patient"
      options={PATIENT_TABS}
      value={value}
      onValueChange={setValue}
      size="lg"
      highlightClassName="bg-brand shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]"
      className="absolute top-[141px] left-1/2 z-20 flex! h-10 w-[311px] -translate-x-1/2 border border-black/10 bg-background! p-[3px] dark:border-white/15 [&_[data-checked]]:text-white [&>*]:flex-1 [&>*]:px-2 [&>*]:font-normal"
    />
  )
}

type DoctorPageProps = {
  /** Where the scrolling column starts. */
  top?: number
  /** Gap between the cards, in px. */
  gap?: number
  /** Show the patient's tabs with this one chosen. */
  tabs?: PatientTab
  /** Which dock tab is lit. */
  dock?: DoctorTab
  /** Scroll the column down this far on first paint, as the frame shows it. */
  scrolledTo?: number
  /** A white edge under the top bar that content scrolls beneath. */
  scrollEdge?: boolean
  children: React.ReactNode
  /** Sheets, composers and toasts laid over the page. */
  overlay?: React.ReactNode
}

/** A clinician page: back, the clinician's photo, optional tabs, glass cards and the dock. */
function DoctorPage({
  top = 145,
  gap = 12,
  tabs,
  dock = "patients",
  scrolledTo,
  scrollEdge = false,
  children,
  overlay,
}: DoctorPageProps) {
  const scrollRef = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    if (scrolledTo && scrollRef.current) scrollRef.current.scrollTop = scrolledTo
  }, [scrolledTo])

  return (
    <Screen>
      <VioletBackdrop variant="fade" />
      <div
        ref={scrollRef}
        className="absolute inset-0 flex flex-col items-center overflow-y-auto pb-[120px] [scrollbar-width:none]"
        style={{ paddingTop: top, gap }}
      >
        {children}
      </div>
      {scrollEdge ? (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[216px] bg-linear-to-b from-background via-background via-62% to-transparent"
        />
      ) : null}
      <TopBar
        className="absolute inset-x-0 top-0 z-20 items-start pt-[51px] pr-[47px] pl-[37px]"
        start={<BackButton className="mt-2 size-11" />}
        end={<PersonAvatar name="Dr. Mehta" src={APP_ASSETS.avatarRohan} size="lg" />}
      />
      {tabs ? <PatientTabs defaultValue={tabs} /> : null}
      <DoctorDock active={dock} />
      {overlay}
    </Screen>
  )
}

/** A 346px glass card on the page. */
function PageCard({ className, ...props }: React.ComponentProps<typeof GlassSurfaceCard>) {
  return (
    <GlassSurfaceCard
      className={cn("w-[346px] shrink-0 items-start gap-3 overflow-hidden rounded-[32px] p-6", className)}
      {...props}
    />
  )
}

/** "Add patient / Invite by phone.": a page's 30px title and its grey lead. */
function PageHeading({ title, lead }: { title: React.ReactNode; lead?: React.ReactNode }) {
  return (
    <>
      <h1 className="w-full text-[30px] leading-9 font-medium text-foreground">{title}</h1>
      {lead ? <p className="w-full text-[15px] leading-[21px] text-subtle">{lead}</p> : null}
    </>
  )
}

/** "Nothing is shared yet" and its words: a 17px title with a grey paragraph. */
function CardNote({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <>
      <h2 className="w-full text-[17px] leading-[1.2] font-medium text-foreground">{title}</h2>
      <p className="w-full text-sm leading-5 text-subtle">{children}</p>
    </>
  )
}

/** Rows of a card, as a list. */
function RowList({ className, ...props }: React.ComponentProps<"div">) {
  return <div role="list" className={cn("flex w-full flex-col", className)} {...props} />
}

/* -------------------------------------------------------------------------- */
/* Actions and fields                                                          */
/* -------------------------------------------------------------------------- */

/** The violet full-width action ("Make invite"). */
function MainAction({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <PredictButton block onClick={onClick}>
      {children}
    </PredictButton>
  )
}

/** The lavender action under it ("Send again", "Cancel"). */
function SecondAction({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <PredictButton variant="accent" block onClick={onClick} className="text-sm leading-5">
      {children}
    </PredictButton>
  )
}

/** A labelled tinted pill field ("Name · Neha R."). */
function FormField({
  label,
  defaultValue,
  placeholder,
  type,
  inputMode,
  radius = 32,
}: {
  label: React.ReactNode
  defaultValue?: string
  placeholder?: string
  type?: string
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"]
  /** Corner radius in px: 32 on forms, 16 in a sheet. */
  radius?: number
}) {
  return (
    <AppField className="gap-1.5">
      <AppFieldLabel className="ps-0">{label}</AppFieldLabel>
      <AppInput
        defaultValue={defaultValue}
        placeholder={placeholder}
        type={type}
        inputMode={inputMode}
        className="h-auto min-h-[52px] border-black/15 bg-tint px-4 py-4 text-base placeholder:text-subtle dark:border-white/15 dark:bg-white/8"
        style={{ borderRadius: radius }}
      />
    </AppField>
  )
}

/** A two-line setting with a switch at the end ("They said yes to a WhatsApp message"). */
function SettingSwitch({
  title,
  description,
  defaultChecked = false,
}: {
  title: React.ReactNode
  description: React.ReactNode
  defaultChecked?: boolean
}) {
  return (
    <label className="flex w-full cursor-pointer items-center gap-3 px-2 py-3">
      <span className="flex min-w-0 flex-1 flex-col text-foreground">
        <span className="text-base font-medium">{title}</span>
        <span className="text-[15px]">{description}</span>
      </span>
      <Switch
        defaultChecked={defaultChecked}
        className="relative inline-flex h-[26px] w-[48.5px] shrink-0 items-center rounded-full border border-transparent bg-[#dedede] shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/40 data-checked:bg-brand dark:bg-white/25 dark:data-checked:bg-primary"
      >
        <SwitchThumb className="block size-6 rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.2)] transition-[translate] duration-200 data-checked:translate-x-[22.5px] rtl:data-checked:-translate-x-[22.5px]" />
      </Switch>
    </label>
  )
}

/* -------------------------------------------------------------------------- */
/* Patient strip, report rows, overview                                        */
/* -------------------------------------------------------------------------- */

/** "Rohan K. ⋮": the lavender strip under the tabs. */
function PatientStrip({ name = "Rohan K.", onMore }: { name?: string; onMore?: () => void }) {
  return (
    <div className="flex h-[65px] w-[345px] shrink-0 items-center gap-[11px] rounded-[24px] bg-lavender pr-4 pl-[15px] dark:bg-white/10">
      <PersonAvatar name={name} src={APP_ASSETS.avatarRohan} />
      <p className="min-w-0 flex-1 text-base leading-5 text-foreground">{name}</p>
      <PredictButton variant="ghost" size="icon" aria-label={`More for ${name}`} onClick={onMore} className="hover:bg-white/40">
        <EllipsisVertical aria-hidden="true" className="text-brand dark:text-primary" strokeWidth={2} />
      </PredictButton>
    </div>
  )
}

type Marker = { name: string; note: string; value: string }

const MARKERS: { flagged: Marker[]; changed: Marker[] } = {
  flagged: [
    { name: "LDL", note: "Above the lab’s range", value: "102 mg/dL" },
    { name: "Ferritin", note: "Waiting, unit unclear", value: "88" },
  ],
  changed: [
    {
      name: "Vitamin D",
      note: "18 in Jun 2026. In the lab’s range 30 to 100, near the low limit",
      value: "31 ng/mL",
    },
  ],
}

function MarkerRow({ marker }: { marker: Marker }) {
  return (
    <ClinicianRow
      title={marker.name}
      description={marker.note}
      meta={marker.value}
      className="items-center"
    />
  )
}

/** "1 above, 1 waiting · LDL · Ferritin · Changed since Jun 2026 · Vitamin D". */
function MarkerGroups() {
  return (
    <>
      <ClinicianSection className="w-full">1 above, 1 waiting</ClinicianSection>
      <RowList className="gap-1.5">
        {MARKERS.flagged.map((m) => (
          <MarkerRow key={m.name} marker={m} />
        ))}
      </RowList>
      <ClinicianSection className="w-full">Changed since Jun 2026</ClinicianSection>
      <RowList>
        {MARKERS.changed.map((m) => (
          <MarkerRow key={m.name} marker={m} />
        ))}
      </RowList>
    </>
  )
}

/** The report's heading card: "Apollo Diagnostics, 12 Nov 2026". */
function ReportHeadCard() {
  return (
    <PageCard>
      <PageHeading
        title="Apollo Diagnostics, 12 Nov 2026"
        lead="Rohan K. 24 markers: 22 in the lab’s range, 1 above, 1 waiting."
      />
    </PageCard>
  )
}

/** The flagged markers card. */
function MarkersCard({ children }: { children?: React.ReactNode }) {
  return (
    <PageCard className="gap-1.5">
      <MarkerGroups />
      {children}
    </PageCard>
  )
}

/** "All 24 markers", "Original report", then the flagged ones again. */
function FullReportCard({ children, icon }: { children?: React.ReactNode; icon: React.ReactNode }) {
  return (
    <PageCard className="gap-1.5">
      <RowList className="gap-1.5">
        <ClinicianRow
          leading={<IconTileFor>{icon}</IconTileFor>}
          title="All 24 markers"
          description="HDL 54, triglycerides 118 and 19 more"
        />
        <ClinicianRow leading={<IconTileFor>{icon}</IconTileFor>} title="Original report" description="PDF from the lab" />
      </RowList>
      <MarkerGroups />
      {children}
    </PageCard>
  )
}

function IconTileFor({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-[20px] bg-lavender text-brand dark:text-primary [&_svg]:size-5">
      {children}
    </span>
  )
}

/** Overview: the waiting report and the readings. */
function OverviewCards({ reportIcon, children }: { reportIcon: React.ReactNode; children?: React.ReactNode }) {
  return (
    <>
      <PageCard className="gap-0">
        <RowList>
          <ClinicianRow
            static
            leading={<IconTileFor>{reportIcon}</IconTileFor>}
            title="12 Nov report"
            description="Apollo Diagnostics. Waiting 13 days"
          />
        </RowList>
      </PageCard>
      <PageCard>
        <div role="list" className="flex w-full flex-col gap-3">
          <MetricRow
            glyph={<RangeDotsGlyph values={[0.6, 0.3, 0.8, 0.5, 0.2, 0.7]} />}
            title="Resting heart rate"
            description="Inside their usual so far"
            value="58"
            unit="bpm"
            className="h-auto min-h-[60px]"
          />
          <MetricRow
            glyph={<ProgressGlyph value={43 / 56} usual={48.25 / 56} />}
            title="Sleep"
            description="40 min under their usual"
            value="7 h 40 m"
            className="h-auto min-h-[60px]"
          />
        </div>
        <div className="flex w-full items-center gap-2.5 px-3 py-3.5">
          <p className="min-w-0 flex-1 text-base font-medium text-foreground">Vitamin D</p>
          <p className="shrink-0 text-[15px] whitespace-nowrap text-subtle">31 ng/mL</p>
          <StatusChip className="w-[119px] shadow-[inset_0_-1px_8px_rgb(0_0_0/0.1)]">Was 18</StatusChip>
        </div>
        {children}
      </PageCard>
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* Messages                                                                    */
/* -------------------------------------------------------------------------- */

/** A message: theirs on white with a lavender rim, mine on lavender; `failed` is the dashed brown rim. */
function Bubble({
  from,
  meta,
  failed = false,
  onRetry,
  children,
}: {
  from: "theirs" | "mine"
  meta: React.ReactNode
  failed?: boolean
  onRetry?: () => void
  children: React.ReactNode
}) {
  const mine = from === "mine"
  const bubble = (
    <span
      className={cn(
        "block w-[264px] rounded-[20px] border-[1.5px] px-[17px] py-[13px] text-start text-base leading-[1.25] text-foreground",
        mine ? "border-lavender bg-lavender dark:border-white/10 dark:bg-white/10" : "border-lavender bg-background dark:border-white/15",
        failed && "border-dashed border-warning dark:border-warning"
      )}
    >
      {children}
    </span>
  )
  return (
    <div className={cn("flex w-[288px] shrink-0 flex-col gap-1.5", mine ? "items-end" : "items-start")}>
      {failed ? (
        <button
          type="button"
          onClick={onRetry}
          className="rounded-[20px] outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          {bubble}
        </button>
      ) : (
        bubble
      )}
      <p className={cn("text-xs leading-[1.25] whitespace-nowrap", failed ? "text-foreground" : "text-subtle")}>{meta}</p>
    </div>
  )
}

/** Add, type, send: the row over the dock. */
function MessageComposer() {
  return (
    <div className="absolute top-[730px] left-[27px] z-30 flex w-[349px] items-center justify-between">
      <PredictButton variant="soft" size="icon-lg" aria-label="Add">
        <Plus aria-hidden="true" size={24} strokeWidth={1} absoluteStrokeWidth />
      </PredictButton>
      <AppInput
        aria-label="Message"
        placeholder="Message"
        className="h-12 w-[236px] border-black/5 bg-background px-6 text-sm placeholder:text-foreground/70"
      />
      <PredictButton variant="soft" size="icon-lg" aria-label="Send">
        <SendHorizontal aria-hidden="true" size={20} strokeWidth={1.25} absoluteStrokeWidth />
      </PredictButton>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Sheet and toast                                                             */
/* -------------------------------------------------------------------------- */

/** A glass sheet rising over the page from `top`, past the bottom edge. */
function PageSheet({
  top,
  title,
  lead,
  children,
}: {
  top: number
  title: React.ReactNode
  lead?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <GlassSurfaceCard
      role="dialog"
      aria-modal="true"
      aria-label={typeof title === "string" ? title : undefined}
      className="absolute inset-x-0 bottom-0 z-50 items-center gap-[15px] overflow-hidden rounded-[40px] rounded-b-none px-[30px] pt-5 pb-10"
      style={{ top }}
    >
      <span aria-hidden className="h-[7px] w-[149px] shrink-0 rounded-[3.5px] bg-brand/50 dark:bg-primary/50" />
      <h2 className="w-full text-2xl leading-[1.2] font-medium text-foreground">{title}</h2>
      {lead ? <p className="w-full text-[15px] leading-[21px] text-subtle">{lead}</p> : null}
      {children}
    </GlassSurfaceCard>
  )
}

/** The violet frosted toast ("Changes saved."). */
function SavedToast({ top, children }: { top: number; children: React.ReactNode }) {
  return (
    <AppToast
      className="absolute left-6 z-50 h-[57px] w-[354px] border-[1.25px] border-white/85 bg-[linear-gradient(rgb(235_229_255/0.2),rgb(235_229_255/0.2)),linear-gradient(rgb(51_0_102/0.6),rgb(51_0_102/0.6))] py-2.5 pr-3 pl-[18px] text-white shadow-[inset_0_0_30px_rgb(66_0_128/0.2),0_14px_36px_rgb(20_0_56/0.38)] dark:border-white/20 dark:bg-[linear-gradient(rgb(235_229_255/0.1),rgb(235_229_255/0.1)),linear-gradient(rgb(51_0_102/0.75),rgb(51_0_102/0.75))]"
      style={{ top }}
    >
      <span className="text-base leading-[1.25] font-medium">{children}</span>
    </AppToast>
  )
}

export {
  Bubble,
  CardNote,
  DoctorDock,
  DoctorPage,
  FormField,
  FullReportCard,
  IconTileFor,
  MainAction,
  MarkersCard,
  MessageComposer,
  OverviewCards,
  PageCard,
  PageHeading,
  PageSheet,
  PatientStrip,
  ReportHeadCard,
  RowList,
  SavedToast,
  SecondAction,
  SettingSwitch,
  type DoctorTab,
  type PatientTab,
}
