"use client"

import * as React from "react"
import { Building2, Droplet, HeartPulse, Plus, ScanLine, Scale, Watch } from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"
import { AppDock } from "@workspace/ui/predict/app/app-dock"
import { BackButton, PageTitle, StatusBar, TextLink, TopBar, VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { DetailCard, DetailCardText, ProfileTopBar } from "@workspace/ui/predict/app/care"
import { ConfirmationHero, ConfirmationText } from "@workspace/ui/predict/app/confirmation"
import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import { GlassSurfaceCard, SurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { APP_ASSETS } from "../../assets"
import { Screen } from "../../screen"

// Shared parts of the "Proposed Wearable metrics" device screens in this batch:
// the connect flow (status bar, back button, violet glow), its state pages
// (a lavender disc, a title, a line and two actions), the "What Predict reads"
// list, the frosted sheet that rises over a page, and the "Add more" page.

/* -------------------------------------------------------------------------- */
/* Page chrome                                                                 */
/* -------------------------------------------------------------------------- */

/** The connect flow's page: status bar, the 44px back button and the violet glow. */
function DevicePage({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <Screen className={className}>
      <VioletBackdrop variant="glow" />
      <StatusBar />
      <TopBar className="absolute inset-x-0 top-0 ps-[37px] pt-[59px]" start={<BackButton className="size-11" />} />
      {children}
    </Screen>
  )
}

/** The family-home page: back button, Rohan's photo, the dock and its violet band. */
function HomePage({ children, dock = true }: { children: React.ReactNode; dock?: boolean }) {
  return (
    <Screen>
      <VioletBackdrop variant="fade" />
      <ProfileTopBar name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} />
      {children}
      {dock ? <AppDock active="today" /> : null}
    </Screen>
  )
}

/** The lavender second action with violet 14px text ("Measure again", "Not now"). */
function SecondaryButton({ className, ...props }: React.ComponentProps<typeof PredictButton>) {
  return <PredictButton variant="accent" size="lg" block className={cn("text-sm leading-5", className)} {...props} />
}

/* -------------------------------------------------------------------------- */
/* State pages                                                                 */
/* -------------------------------------------------------------------------- */

type StateBodyProps = {
  icon: React.ReactNode
  title: React.ReactNode
  text: React.ReactNode
  primary: React.ReactNode
  secondary: React.ReactNode
  /** Top of the 120px disc, in px. */
  top: number
  /** Width of the column (buttons span it). */
  width: number
  /** Width the title wraps at. */
  titleWidth?: number
  /** Width the grey line wraps at. */
  textWidth?: number
}

/** The centred disc, title, line and two stacked actions of a state page. */
function StateBody({ icon, title, text, primary, secondary, top, width, titleWidth, textWidth }: StateBodyProps) {
  return (
    <div
      className="absolute left-1/2 z-10 flex -translate-x-1/2 flex-col items-stretch gap-4"
      style={{ top, width }}
    >
      <ConfirmationHero
        icon={icon}
        title={title}
        className={cn(titleWidth ? "[&_h1]:w-(--title-w)" : undefined)}
        style={titleWidth ? ({ "--title-w": `${titleWidth}px` } as React.CSSProperties) : undefined}
      >
        <ConfirmationText style={{ width: textWidth ?? width }}>{text}</ConfirmationText>
      </ConfirmationHero>
      <PredictButton block>{primary}</PredictButton>
      <SecondaryButton>{secondary}</SecondaryButton>
    </div>
  )
}

/** A connect-flow state page ("No readings are arriving", "Sync did not finish"). */
function DeviceStatePage(props: StateBodyProps) {
  return (
    <DevicePage>
      <StateBody {...props} />
    </DevicePage>
  )
}

/* -------------------------------------------------------------------------- */
/* Glass lists                                                                 */
/* -------------------------------------------------------------------------- */

/** The 346px glass card the flow's lists sit on. */
function GlassList({ className, children, style }: { className?: string; children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <GlassSurfaceCard
      className={cn("absolute left-1/2 z-10 w-[346px] -translate-x-1/2 gap-[19px] rounded-[32px] p-6", className)}
      style={style}
    >
      {children}
    </GlassSurfaceCard>
  )
}

/** One line of a glass list: the name at the start, anything at the end. */
function GlassListRow({ label, children }: { label: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div role="listitem" className="flex h-7 w-full items-center justify-between gap-3">
      <span className="text-base leading-5 whitespace-nowrap text-foreground">{label}</span>
      {children}
    </div>
  )
}

const READS: [string, string][] = [
  ["Sleep", "Times and stages"],
  ["Heart", "Rate, resting rate, HRV"],
  ["Breathing", "Oxygen, breaths a minute"],
  ["Activity", "Steps, energy, exercise, VO2 max"],
  ["Body", "Weight, body fat, temperature"],
  ["Readings", "Blood pressure, glucose"],
]

/** Step 2: "What Predict reads" from the watch, with Continue and "How this is used". */
function ReadsPage({ children }: { children?: React.ReactNode }) {
  return (
    <DevicePage>
      <PageTitle className="absolute top-[112px] left-1/2 w-[300px] -translate-x-1/2 text-center">What Predict reads</PageTitle>
      <p className="absolute top-[215px] left-1/2 w-[313px] -translate-x-1/2 text-center text-base leading-[1.25] text-foreground">
        From your Apple Watch, through Apple Health.
      </p>
      <GlassList className="top-[276px]">
        <div role="list" aria-label="What Predict reads" className="flex flex-col gap-[19px]">
          {READS.map(([label, detail]) => (
            <GlassListRow key={label} label={label}>
              <span className="text-[15px] leading-[1.25] whitespace-nowrap text-subtle">{detail}</span>
            </GlassListRow>
          ))}
        </div>
      </GlassList>
      <PredictButton className="absolute top-[630px] left-1/2 z-10 w-[290px] -translate-x-1/2">Continue</PredictButton>
      <TextLink className="absolute top-[690px] left-1/2 z-10 -translate-x-1/2 font-medium no-underline">How this is used</TextLink>
      <p className="absolute top-[728px] left-1/2 z-10 w-[250px] -translate-x-1/2 text-center text-sm leading-5 text-white">
        Allow some and not others. Predict uses what you allow and never writes.
      </p>
      {children}
    </DevicePage>
  )
}

/** Step 1's device rows, each with a "+ Connect" pill. */
function DeviceList({ devices, className }: { devices: string[]; className?: string }) {
  return (
    <GlassList className={className}>
      <div role="list" aria-label="Devices" className="flex flex-col gap-[19px]">
        {devices.map((name) => (
          <GlassListRow key={name} label={name}>
            <PredictButton size="xs" className="w-[85px] gap-0.5 px-2 text-xs" aria-label={`Connect ${name}`}>
              <Plus aria-hidden />
              Connect
            </PredictButton>
          </GlassListRow>
        ))}
      </div>
    </GlassList>
  )
}

/* -------------------------------------------------------------------------- */
/* The rising sheet                                                            */
/* -------------------------------------------------------------------------- */

/**
 * The frosted sheet that rises over a page and runs off the bottom edge: the
 * violet handle, a 24px title, one grey line, then its cards and actions.
 */
function RisingSheet({
  top,
  title,
  description,
  children,
}: {
  /** Where the sheet's top edge sits, in px. */
  top: number
  title: React.ReactNode
  description: React.ReactNode
  children: React.ReactNode
}) {
  const titleId = React.useId()
  return (
    <GlassSurfaceCard
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="absolute inset-x-0 bottom-[-40px] z-50 items-center gap-[15px] rounded-[40px] px-[30px] pt-5 pb-[60px] text-foreground"
      style={{ top }}
    >
      <span aria-hidden className="h-[7px] w-[149px] shrink-0 rounded-full bg-brand/50 dark:bg-primary/50" />
      <h2 id={titleId} className="w-full text-2xl leading-[1.2] font-medium">
        {title}
      </h2>
      <p className="w-full text-[15px] leading-[21px] text-subtle">{description}</p>
      {children}
    </GlassSurfaceCard>
  )
}

/** A lavender note in a sheet: a 17px title and a grey line. */
function SheetNote({ title, children, className }: { title: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <DetailCard title={title} className={cn("shrink-0 py-3.5", className)}>
      <DetailCardText>{children}</DetailCardText>
    </DetailCard>
  )
}

/* -------------------------------------------------------------------------- */
/* Add more                                                                    */
/* -------------------------------------------------------------------------- */

function AddMoreGroup({
  label,
  className,
  children,
}: {
  label: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  return (
    <SurfaceCard
      radius="md"
      padding="lg"
      className={cn("absolute left-1/2 w-[346px] -translate-x-1/2 gap-3 rounded-[32px]", className)}
    >
      <h2 className="text-[15px] leading-[1.25] font-medium text-brand dark:text-primary">{label}</h2>
      {children}
    </SurfaceCard>
  )
}

function AddMoreRow({ icon, title, meta }: { icon: React.ReactNode; title: string; meta: string }) {
  return (
    <ListRow
      leading={<IconTile>{icon}</IconTile>}
      title={title}
      meta={meta}
      dense
      className="py-1.5"
    />
  )
}

/** "Add more": by hand, from a device, from a clinic. The page behind the scan sheets. */
function AddMorePage({ children }: { children?: React.ReactNode }) {
  return (
    <HomePage dock={!children}>
      <SurfaceCard radius="md" padding="lg" className="absolute top-[143px] left-1/2 w-[346px] -translate-x-1/2 gap-3 rounded-[32px]">
        <h1 className="text-[30px] leading-9 font-medium">Add more</h1>
        <p className="text-[15px] leading-[21px] text-subtle">Type it in, or let a device send it.</p>
      </SurfaceCard>
      <AddMoreGroup label="By hand" className="top-[273px]">
        <ListGroup divided>
          <AddMoreRow icon={<HeartPulse />} title="Blood pressure" meta="Type it in" />
          <AddMoreRow icon={<Droplet />} title="Blood glucose" meta="Type it in" />
          <AddMoreRow icon={<Scale />} title="Weight" meta="Type it in" />
        </ListGroup>
      </AddMoreGroup>
      <AddMoreGroup label="From a device" className="top-[541px]">
        <ListGroup>
          <AddMoreRow icon={<Watch />} title="Connect a device" meta="Watch, cuff, scale" />
        </ListGroup>
      </AddMoreGroup>
      <AddMoreGroup label="From a clinic" className="top-[681px]">
        <ListGroup divided>
          <AddMoreRow icon={<Building2 />} title="Clinic analyser" meta="After a clinic scan" />
          <AddMoreRow icon={<ScanLine />} title="DXA scan" meta="Upload a scan" />
        </ListGroup>
      </AddMoreGroup>
      {children}
    </HomePage>
  )
}

export {
  AddMorePage,
  DeviceList,
  DevicePage,
  DeviceStatePage,
  GlassList,
  GlassListRow,
  HomePage,
  ReadsPage,
  RisingSheet,
  SecondaryButton,
  SheetNote,
  StateBody,
  type StateBodyProps,
}
