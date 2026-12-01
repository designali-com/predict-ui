"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react"

import { GlassBadge } from "@workspace/ui/components/liquid-glass/glass-badge"
import { GlassButton } from "@workspace/ui/components/liquid-glass/glass-button"
import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { GlassSlideToConfirm } from "@workspace/ui/components/liquid-glass/glass-slide-to-confirm"
import { GlassTabs } from "@workspace/ui/components/liquid-glass/glass-tabs"
import { ChartNights } from "@workspace/ui/predict/health/chart-nights"
import { DailyScoreCard } from "@workspace/ui/predict/health/daily-score-card"
import { MarkerCard } from "@workspace/ui/predict/health/marker-card"
import { RangeControl } from "@workspace/ui/predict/health/range-control"
import { SleepNight } from "@workspace/ui/predict/health/sleep-night"
import { TwinAgeCard } from "@workspace/ui/predict/health/twin-age-card"

import { PhoneFrame } from "@/src/components/screens/phone-frame"
import { screen } from "@/src/components/screens/types"
import * as aiAnswer from "@/src/components/screens/ai/b01/2-answer"
import * as careTeam from "@/src/components/screens/care-you/b01/1-care-team"
import * as familyHome from "@/src/components/screens/family/b01/1-family-home"
import * as welcome from "@/src/components/screens/onboarding/b01/1-welcome-and-number"
import * as plansHome from "@/src/components/screens/plans/b01/1-plans-home-from-see-all"
import * as podOpen from "@/src/components/screens/quick-log/b01/2-pod-open"
import * as todayTop from "@/src/components/screens/today/b01/1-today-top"
import * as twinHome from "@/src/components/screens/twin/b01/1-twin-home"
import * as allMetrics from "@/src/components/screens/wearables/b01/1-all-metrics"

/**
 * One screen from each main flow, in the order a person meets them. Imported one by one
 * (not through the registry) so the homepage doesn't bundle all thousand screens.
 */
const featured = [
  screen("onboarding-1-welcome-and-number", "931:969", welcome),
  screen("today-1-today-top", "1101:9820", todayTop),
  screen("quick-log-2-pod-open", "939:1116", podOpen),
  screen("twin-1-twin-home", "955:1024", twinHome),
  screen("wearables-1-all-metrics", "1273:49552", allMetrics),
  screen("plans-1-plans-home-from-see-all", "1278:55483", plansHome),
  screen("ai-2-answer", "968:2944", aiAnswer),
  screen("family-1-family-home", "976:5112", familyHome),
  screen("care-you-1-care-team", "1281:60830", careTeam),
]

export interface ShowcaseFlow {
  slug: string
  title: string
  description?: string
  count: number
}

export interface ShowcaseStats {
  /** Docs pages per section folder, e.g. { health: 63, glass: 12 }. */
  docs: Record<string, number>
  /** The screen gallery's flows, counted on the server. */
  flows: ShowcaseFlow[]
}

export function Showcase({ stats }: { stats: ShowcaseStats }) {
  const screenCount = stats.flows.reduce((sum, flow) => sum + flow.count, 0)

  const numbers = [
    { value: screenCount, label: "screens from Figma", href: "/screens" },
    { value: stats.docs.health ?? 0, label: "health components", href: "/docs/health/daily-score-card" },
    { value: stats.docs.glass ?? 0, label: "glass components", href: "/docs/glass/glass-button" },
    {
      value: (stats.docs.app ?? 0) + (stats.docs.components ?? 0),
      label: "app kit and base components",
      href: "/docs/app/app-page",
    },
  ]

  return (
    <>
      <section className="grid grid-cols-2 border-b md:grid-cols-4">
        {numbers.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex flex-col gap-1 border-b p-6 transition-colors odd:border-r hover:bg-muted/40 md:border-r md:border-b-0 md:p-8 md:last:border-r-0"
          >
            <span className="font-display text-heading-40 tabular-nums">{item.value}</span>
            <span className="text-sm text-muted-foreground">{item.label}</span>
          </Link>
        ))}
      </section>

      <ShowcaseSection
        title="The app, screen by screen"
        description="Every Figma frame is a live React screen. Open one at full size, or flip it to dark."
        href="/screens"
        cta="All screens"
      >
        <div className="flex gap-6 overflow-x-auto px-4 pb-10 md:px-8">
          {featured.map((screen) => (
            <PhoneFrame key={screen.slug} screen={screen} scale={0.5} theme="light" />
          ))}
        </div>
      </ShowcaseSection>

      <ShowcaseSection
        title="Liquid glass"
        description="Buttons, tabs, cards and controls of glass that bend what lies behind them."
        href="/docs/glass/glass-button"
        cta="Glass docs"
      >
        <div className="px-4 pb-10 md:px-8">
          <GlassStage />
        </div>
      </ShowcaseSection>

      <ShowcaseSection
        title="Health components"
        description="Scores, charts and result cards from the Figma component library, every state a prop away."
        href="/docs/health/element-band"
        cta="Health docs"
      >
        <div className="grid gap-px border-t bg-border md:grid-cols-2 xl:grid-cols-3">
          <Tile title="Daily score" href="/docs/health/daily-score-card">
            <DailyScoreCard state="scored" score={80} />
          </Tile>
          <Tile title="Nights, against your usual" href="/docs/health/chart-nights">
            <NightsChart />
          </Tile>
          <Tile title="Twin age" href="/docs/health/twin-age-card">
            <div className="w-full max-w-[382px]">
              <TwinAgeCard state="age-with-gap" biologicalAge={41} calendarAge={38} date="12 Nov" />
            </div>
          </Tile>
          <Tile title="A blood marker" href="/docs/health/marker-card">
            <MarkerCard state="filled" severity="normal" value={3.4} />
          </Tile>
          <Tile title="Sleep, one night" href="/docs/health/sleep-night">
            <div className="w-full max-w-[342px]">
              <SleepNight form="stages" fill="filled" />
            </div>
          </Tile>
          <Tile title="Browse all" href="/docs/health/element-band">
            <div className="flex flex-col items-center gap-2 text-center">
              <span className="font-display text-heading-40 tabular-nums">{stats.docs.health ?? 0}</span>
              <span className="text-sm text-muted-foreground">components, each with demos</span>
            </div>
          </Tile>
        </div>
      </ShowcaseSection>

      <ShowcaseSection
        title="Flows"
        description="The screens, grouped the way the Figma file is."
        href="/screens"
        cta="Open the gallery"
      >
        <div className="grid border-t sm:grid-cols-2 lg:grid-cols-3">
          {stats.flows.map((group) => (
            <Link
              key={group.slug}
              href={`/screens#${group.slug}`}
              className="flex flex-col gap-1 border-b p-6 transition-colors hover:bg-muted/40 sm:odd:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0"
            >
              <span className="flex items-baseline justify-between gap-2">
                <span className="text-heading-20 font-medium">{group.title}</span>
                <span className="text-sm text-muted-foreground tabular-nums">{group.count}</span>
              </span>
              {group.description ? (
                <span className="text-sm text-muted-foreground">{group.description}</span>
              ) : null}
            </Link>
          ))}
        </div>
      </ShowcaseSection>
    </>
  )
}

function ShowcaseSection({
  title,
  description,
  href,
  cta,
  children,
}: {
  title: string
  description: string
  href: string
  cta: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col border-b">
      <header className="flex flex-wrap items-end justify-between gap-4 px-4 pt-12 pb-6 md:px-8">
        <div className="flex max-w-xl flex-col gap-1">
          <h2 className="font-display text-heading-32">{title}</h2>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <Link href={href} className="inline-flex items-center gap-1 text-sm hover:underline">
          {cta}
          <ArrowRightIcon className="size-4" />
        </Link>
      </header>
      {children}
    </section>
  )
}

function Tile({ title, href, children }: { title: string; href: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4 bg-background p-6">
      <Link
        href={href}
        className="inline-flex items-center gap-1 self-start text-xs text-muted-foreground hover:text-foreground"
      >
        {title}
        <ArrowUpRightIcon className="size-3" />
      </Link>
      <div className="flex min-h-56 flex-1 items-center justify-center">{children}</div>
    </div>
  )
}

function NightsChart() {
  const [range, setRange] = React.useState<7 | 30 | 90>(30)
  return (
    <div className="flex w-[342px] flex-col gap-4">
      <RangeControl
        selected={range}
        onSelectedChange={(value) => value !== "day" && setRange(value)}
        aria-label="Chart range"
      />
      <ChartNights range={range} fill="solid-band" />
    </div>
  )
}

const ranges = [
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
  { value: "year", label: "Year" },
]

const wait = () => new Promise((resolve) => setTimeout(resolve, 1800))

/** The glass components over a moving, colourful backdrop, so the glass has something to bend. */
function GlassStage() {
  const [range, setRange] = React.useState("month")

  return (
    <div className="relative grid gap-10 overflow-hidden rounded-3xl bg-chart-2 p-8 md:grid-cols-2 md:p-12">
      <div aria-hidden className="absolute -top-16 left-1/4 size-64 rounded-full bg-chart-4 blur-2xl dark:bg-chart-3" />
      <div aria-hidden className="absolute right-10 -bottom-20 size-72 rounded-full bg-chart-1 blur-2xl" />
      <div aria-hidden className="absolute top-1/3 -left-10 size-40 rounded-full bg-chart-5 blur-xl" />

      <div className="relative flex flex-col items-start justify-center gap-6">
        <GlassTabs aria-label="Date range" value={range} onValueChange={setRange} options={ranges} />
        <div className="flex flex-wrap items-center gap-3">
          <GlassButton tint={0.35} icon={<ArrowRightIcon />}>
            View report
          </GlassButton>
          <GlassButton tint={0.35}>Book a test</GlassButton>
        </div>
        <GlassSlideToConfirm
          className="w-full max-w-xs"
          fillClassName="bg-primary text-primary-foreground"
          pendingLabel="Booking"
          successLabel="Booked"
          resetAfter={2500}
          onConfirm={wait}
        >
          Slide to book test
        </GlassSlideToConfirm>
      </div>

      <div className="relative flex items-center justify-center">
        <GlassCard className="relative w-full max-w-72 p-6">
          <GlassBadge className="absolute -top-2.5 -right-3 bg-primary text-primary-foreground">
            New
          </GlassBadge>
          <p className="text-sm text-inherit opacity-80">Biological age</p>
          <p className="text-heading-48 font-medium text-inherit tabular-nums">34.2</p>
          <p className="text-sm text-inherit opacity-80">2.8 years younger than your calendar age.</p>
        </GlassCard>
      </div>
    </div>
  )
}
