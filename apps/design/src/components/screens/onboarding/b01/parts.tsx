"use client"

import * as React from "react"
import { CalendarDaysIcon } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"
import { GlassCard } from "@workspace/ui/components/liquid-glass"
import {
  AppChip,
  AppDock,
  AppField,
  AppFieldDescription,
  AppFieldLabel,
  AppInput,
  AppPrefixInput,
  AppleIcon,
  BackButton,
  BodyHero,
  ButtonStack,
  CodeInput,
  DialMarker,
  Greeting,
  PageLead,
  PageTitle,
  PredictButton,
  PredictMark,
  StatusBar,
  SurfaceCard,
  SurfaceCardDescription,
  SurfaceCardEyebrow,
  SurfaceCardTitle,
  TextLink,
  VioletBackdrop,
} from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { APP_ASSETS } from "../../assets"

// Shared parts of the proposed onboarding: the sign-in page chrome (violet glow,
// back button, PREDICT mark), the welcome form, the code step, the promise card
// and the first day on Today.

/* ---------------------------------------------------------------- page ---- */

/**
 * A sign-in page: status bar, the violet glow, an optional back button at
 * y = 56, the PREDICT mark at `markTop`, and the content column from `top`.
 */
export function OnboardingPage({
  back = false,
  markTop,
  top,
  children,
}: {
  back?: boolean
  /** Top of the 64 × 72 mark; leave out for pages without it. */
  markTop?: number
  /** Top of the first line of content. */
  top: number
  children: React.ReactNode
}) {
  return (
    <Screen>
      <VioletBackdrop />
      <StatusBar />
      {back ? <BackButton className="absolute top-14 left-4 z-20" /> : null}
      {markTop !== undefined ? (
        <PageMark style={{ top: markTop }} />
      ) : null}
      <div className="absolute inset-x-0 flex flex-col items-center" style={{ top }}>
        {children}
      </div>
    </Screen>
  )
}

function PageMark({ style }: { style?: React.CSSProperties }) {
  return (
    <span aria-hidden="true" className="absolute left-1/2 -translate-x-1/2 text-brand dark:text-primary" style={style}>
      <PredictMark />
    </span>
  )
}

/** The centred 40px title and its 16px lead. */
export function PageHeading({
  title,
  lead,
  titleWidth = 330,
  leadWidth = 330,
  leadGap = 12,
}: {
  title: React.ReactNode
  lead?: React.ReactNode
  titleWidth?: number
  leadWidth?: number
  leadGap?: number
}) {
  return (
    <>
      <PageTitle className="text-center" style={{ width: titleWidth }}>
        {title}
      </PageTitle>
      {lead ? (
        <PageLead className="text-center leading-[1.2]" style={{ width: leadWidth, marginTop: leadGap }}>
          {lead}
        </PageLead>
      ) : null}
    </>
  )
}

/** A 290px labelled pill field with helper text under it. */
export function PillField({
  label,
  help,
  className,
  children,
}: {
  label: React.ReactNode
  help?: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  return (
    <AppField className={cn("w-[290px] gap-1", className)}>
      <AppFieldLabel>{label}</AppFieldLabel>
      {children}
      {help ? <AppFieldDescription className="mt-1">{help}</AppFieldDescription> : null}
    </AppField>
  )
}

/** The mobile number field with its fixed +91. */
export function PhoneInput() {
  return <AppPrefixInput prefix="+91" type="tel" inputMode="tel" autoComplete="tel-national" />
}

/** The birth date field: placeholder and a calendar icon at the end. */
export function DateInput() {
  return (
    <div className="relative w-full">
      <AppInput placeholder="DD / MM / YYYY" inputMode="numeric" className="ps-5 pe-12" />
      <CalendarDaysIcon
        aria-hidden="true"
        className="pointer-events-none absolute end-5 top-1/2 size-[18px] -translate-y-1/2 text-subtle"
      />
    </div>
  )
}

/** "Continue with Apple", the soft second action. */
export function AppleButton() {
  return (
    <PredictButton variant="soft" block>
      Continue with Apple
      <AppleIcon />
    </PredictButton>
  )
}

/* -------------------------------------------------------------- welcome ---- */

/** Frames 1 and 1d: title, a lavender example card, the number, two sign-in actions. */
export function WelcomeScreen({
  eyebrow,
  cardTitle,
  cardText,
  help,
}: {
  eyebrow: React.ReactNode
  cardTitle: React.ReactNode
  cardText: React.ReactNode
  help: React.ReactNode
}) {
  return (
    <OnboardingPage markTop={58} top={146}>
      <PageHeading
        title="Your blood report, explained"
        lead="And the one thing worth doing about it."
        leadGap={8}
      />
      <SurfaceCard tone="lavender" radius="md" padding="md" className="mt-[17px] w-[290px] gap-1.5 shadow-none">
        <SurfaceCardEyebrow>{eyebrow}</SurfaceCardEyebrow>
        <SurfaceCardTitle size="lg">{cardTitle}</SurfaceCardTitle>
        <SurfaceCardDescription>{cardText}</SurfaceCardDescription>
      </SurfaceCard>
      <PillField label="Mobile number" help={help} className="mt-4">
        <PhoneInput />
      </PillField>
      <ButtonStack className="mt-[15px]">
        <PredictButton block>Send me a code</PredictButton>
        <AppleButton />
      </ButtonStack>
      <TextLink className="mt-4">Lost access to this number?</TextLink>
    </OnboardingPage>
  )
}

/* ----------------------------------------------------------------- code ---- */

/**
 * Frames 2, 2b, 2c and 2d: "Enter the code", the six cells, a line under them
 * and the actions from y = 456.
 */
export function CodeStep({
  code = "",
  highlight,
  invalid = false,
  disabled = false,
  message,
  warning = false,
  actionsTop = 456,
  children,
}: {
  code?: string
  /** The cell typing goes to, outlined in violet. */
  highlight?: number
  invalid?: boolean
  disabled?: boolean
  message: React.ReactNode
  /** Show the line under the cells in amber. */
  warning?: boolean
  actionsTop?: number
  children: React.ReactNode
}) {
  return (
    <OnboardingPage back markTop={82} top={200}>
      <PageHeading
        title="Enter the code"
        lead="Sent on WhatsApp to +91 98765 43210."
        titleWidth={346}
        leadWidth={346}
      />
      <CodeInput
        aria-label="Code"
        defaultValue={code}
        highlight={highlight}
        invalid={invalid}
        invalidTone="warning"
        disabled={disabled}
        className={cn("mt-[45px]", disabled && "opacity-50")}
      />
      <p
        className={cn(
          "mt-3.5 w-[290px] text-center text-sm leading-[1.25]",
          warning ? "text-warning" : "text-subtle"
        )}
        role={warning ? "alert" : undefined}
      >
        {message}
      </p>
      <div
        className="absolute inset-x-0 flex flex-col items-center"
        style={{ top: actionsTop - 200 }}
      >
        {children}
      </div>
    </OnboardingPage>
  )
}

/** "Send it by SMS instead" and "Change number" under the code actions. */
export function CodeLinks({ sms = true }: { sms?: boolean }) {
  return (
    <div className="mt-4 flex flex-col items-center gap-[19px]">
      {sms ? <TextLink>Send it by SMS instead</TextLink> : null}
      <TextLink>Change number</TextLink>
    </div>
  )
}

/* -------------------------------------------------------------- promise ---- */

/** The tinted, inner-glowing card of what Predict keeps (frames 4 and 4a). */
export function PromiseCard({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <SurfaceCard
      tone="glow"
      radius="md"
      padding="none"
      className={cn("w-[346px] bg-tint p-7", className)}
      {...props}
    />
  )
}

/** A heading and its grey text inside the promise card. */
export function PromiseSection({
  title,
  size = "md",
  className,
  children,
}: {
  title: React.ReactNode
  /** `md` is 16 / 14px (frame 4), `sm` 15 / 13px (the full notice). */
  size?: "md" | "sm"
  className?: string
  children: React.ReactNode
}) {
  return (
    <section className={cn("flex w-[290px] flex-col gap-1 leading-[1.25]", className)}>
      <h2 className={cn("font-medium text-foreground", size === "md" ? "text-base" : "text-[15px]")}>
        {title}
      </h2>
      {typeof children === "string" ? (
        <p className={cn("text-subtle", size === "md" ? "text-sm" : "text-[13px]")}>{children}</p>
      ) : (
        children
      )}
    </section>
  )
}

/* ------------------------------------------------------------ first day ---- */

const WEEK = ["S", "M", "T", "W", "T", "F", "S"]

/** A day on the first-day ring: today in lavender, the rest white, all 32px. */
function FirstDayWeek() {
  return (
    <>
      {WEEK.map((label, index) => {
        const step = index - 3
        return (
          <DialMarker key={index} step={step}>
            <span
              aria-current={step === 0 ? "date" : undefined}
              className={cn(
                "flex size-8 items-center justify-center rounded-full text-[10.5px] leading-none text-foreground",
                step === 0 ? "bg-lavender" : "border border-[#e2e2e2] bg-background dark:border-white/15"
              )}
            >
              {label}
            </span>
          </DialMarker>
        )
      })}
    </>
  )
}

/** "Muscle Age, est. 34": a lavender estimate pill over the body. */
function AgePill({
  label,
  value,
  top,
  className,
}: {
  label: string
  value: number
  top: number
  className?: string
}) {
  return (
    <AppChip
      className={cn(
        "absolute justify-between text-sm leading-5 font-normal text-foreground dark:text-foreground",
        className
      )}
      style={{ top }}
    >
      <span>{label}</span>
      <span className="tabular-nums">{value}</span>
    </AppChip>
  )
}

/**
 * Frames 5 and 5e: Today on the first day: greeting, ring and body, the two
 * age estimates, a violet glass card and the dock.
 */
export function FirstDayToday({
  name,
  avatarSrc,
  pillsTop,
  cardTop,
  children,
}: {
  name: string
  avatarSrc?: string
  /** Top of the Muscle Age pill; Twin Age sits 60px under it. */
  pillsTop: number
  cardTop: number
  children: React.ReactNode
}) {
  return (
    <Screen>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-438px] left-[-95px] -z-10 size-[593px] rounded-full bg-brand blur-[100px]"
      />
      <BodyHero src={APP_ASSETS.body} dial={<FirstDayWeek />} notch={false} />
      <Greeting name={name} avatarSrc={avatarSrc} />
      <AgePill label="Muscle Age, est." value={34} top={pillsTop} className="left-[230px] w-[158px]" />
      <AgePill label="Twin Age, est." value={42} top={pillsTop + 60} className="left-[26px] w-[146px]" />
      <GlassCard
        tint={0.5}
        blur={12}
        optics={{ tintColor: "rgb(51 0 102)" }}
        className="absolute left-1/2 z-10 flex w-[307px] -translate-x-1/2 flex-col items-center gap-3 rounded-[24px] !border-white/30 !bg-[rgb(51_0_102/0.5)] p-[30px] !text-white shadow-surface"
        style={{ top: cardTop }}
      >
        {children}
      </GlassCard>
      <AppDock active="today" />
    </Screen>
  )
}

/** The white text parts of the first-day card. */
export function DayCardTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="w-full text-lg leading-[1.25] font-medium">{children}</h2>
}

export function DayCardText({ className, children }: { className?: string; children: React.ReactNode }) {
  return <p className={cn("w-full text-sm leading-[1.25] opacity-92", className)}>{children}</p>
}
