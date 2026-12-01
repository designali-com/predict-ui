"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { PredictButton } from "./predict-button"

// Plans: the header of a plan card, the lavender tiles meals and steps sit in,
// the week of logged days, the quick-log card for food and the toast after
// saving (Figma "PREDICT · Proposed Plans", 966:1180).

/* -------------------------------------------------------------------------- */
/* Icons, copied from the Figma vectors                                        */
/* -------------------------------------------------------------------------- */

type IconProps = React.ComponentProps<"svg">

function Icon({ size = 20, children, ...props }: IconProps & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {children}
    </svg>
  )
}

function PlanPersonIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M15.8346 17.5V15.8333C15.8346 14.9493 15.4834 14.1014 14.8583 13.4763C14.2332 12.8512 13.3854 12.5 12.5013 12.5H7.5013C6.61725 12.5 5.7694 12.8512 5.14428 13.4763C4.51916 14.1014 4.16797 14.9493 4.16797 15.8333V17.5M10.0013 9.16667C10.8854 9.16667 11.7332 8.81548 12.3583 8.19036C12.9834 7.56523 13.3346 6.71739 13.3346 5.83333C13.3346 4.94928 12.9834 4.10143 12.3583 3.47631C11.7332 2.85119 10.8854 2.5 10.0013 2.5C9.11725 2.5 8.2694 2.85119 7.64428 3.47631C7.01916 4.10143 6.66797 4.94928 6.66797 5.83333C6.66797 6.71739 7.01916 7.56523 7.64428 8.19036C8.2694 8.81548 9.11725 9.16667 10.0013 9.16667Z" />
    </Icon>
  )
}

function PlanCalendarIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6.66667 1.66602V4.99935M13.3333 1.66602V4.99935M2.5 8.33268H17.5M4.16667 3.33268H15.8333C16.2754 3.33268 16.6993 3.50828 17.0118 3.82084C17.3244 4.1334 17.5 4.55732 17.5 4.99935V16.666C17.5 17.108 17.3244 17.532 17.0118 17.8445C16.6993 18.1571 16.2754 18.3327 15.8333 18.3327H4.16667C3.72464 18.3327 3.30072 18.1571 2.98816 17.8445C2.67559 17.532 2.5 17.108 2.5 16.666V4.99935C2.5 4.55732 2.67559 4.1334 2.98816 3.82084C3.30072 3.50828 3.72464 3.33268 4.16667 3.33268Z" />
    </Icon>
  )
}

/** Fork and knife: Nutrition, Food. */
function PlanCutleryIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.5 1.66602V7.49935C2.5 8.41602 3.25 9.16602 4.16667 9.16602H5.83333M5.83333 9.16602H7.5C7.94203 9.16602 8.36595 8.99042 8.67851 8.67786C8.99107 8.3653 9.16667 7.94138 9.16667 7.49935V1.66602M5.83333 9.16602V1.66602M5.83333 9.16602V18.3327M17.5 12.4993V1.66602C16.3949 1.66602 15.3351 2.105 14.5537 2.8864C13.7723 3.66781 13.3333 4.72761 13.3333 5.83268V10.8327C13.3333 11.7493 14.0833 12.4993 15 12.4993H17.5ZM17.5 12.4993V18.3327" />
    </Icon>
  )
}

/** A pulse line: Exercise programme. */
function PlanPulseIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M18.3346 9.99935H16.268C15.9038 9.99857 15.5494 10.1171 15.2589 10.3368C14.9685 10.5565 14.758 10.8653 14.6596 11.216L12.7013 18.1827C12.6887 18.226 12.6624 18.264 12.6263 18.291C12.5902 18.3181 12.5464 18.3327 12.5013 18.3327C12.4562 18.3327 12.4124 18.3181 12.3763 18.291C12.3402 18.264 12.3139 18.226 12.3013 18.1827L7.7013 1.81602C7.68868 1.77274 7.66236 1.73473 7.6263 1.70768C7.59024 1.68064 7.54638 1.66602 7.5013 1.66602C7.45622 1.66602 7.41236 1.68064 7.3763 1.70768C7.34024 1.73473 7.31392 1.77274 7.3013 1.81602L5.34297 8.78268C5.24502 9.13198 5.03579 9.43978 4.74702 9.65936C4.45826 9.87894 4.10574 9.99831 3.74297 9.99935H1.66797" />
    </Icon>
  )
}

/** A capsule: medicines and supplements. */
function PlanPillIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M7.08415 7.08415L12.9175 12.9175M8.75082 17.0842L17.0842 8.75082C17.4735 8.36921 17.7834 7.9142 17.9959 7.41208C18.2083 6.90997 18.3191 6.37072 18.3219 5.82552C18.3246 5.28032 18.2193 4.73998 18.0119 4.23575C17.8046 3.73151 17.4993 3.27339 17.1138 2.88787C16.7282 2.50235 16.2701 2.19708 15.7659 1.98971C15.2617 1.78234 14.7213 1.67699 14.1761 1.67974C13.6309 1.68249 13.0917 1.7933 12.5896 2.00575C12.0874 2.21821 11.6324 2.52809 11.2508 2.91748L2.91748 11.2508C2.52809 11.6324 2.21821 12.0874 2.00575 12.5896C1.7933 13.0917 1.68249 13.6309 1.67974 14.1761C1.67699 14.7213 1.78234 15.2617 1.98971 15.7659C2.19708 16.2701 2.50235 16.7282 2.88787 17.1138C3.27339 17.4993 3.73151 17.8046 4.23575 18.0119C4.73998 18.2193 5.28032 18.3246 5.82552 18.3219C6.37072 18.3191 6.90997 18.2083 7.41208 17.9959C7.9142 17.7834 8.36921 17.4735 8.75082 17.0842Z" />
    </Icon>
  )
}

/** A four-point spark: a trial you started. */
function PlanSparkIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M10.0013 2.5L11.5846 6.75L15.8346 8.33333L11.5846 9.91667L10.0013 14.1667L8.41797 9.91667L4.16797 8.33333L8.41797 6.75L10.0013 2.5Z" />
    </Icon>
  )
}

/** A shield: Modes. */
function PlanShieldIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M16.6654 10.8331C16.6654 14.9997 13.7487 17.0831 10.282 18.2914C10.1005 18.3529 9.90331 18.35 9.7237 18.2831C6.2487 17.0831 3.33203 14.9997 3.33203 10.8331V4.99972C3.33203 4.77871 3.41983 4.56675 3.57611 4.41047C3.73239 4.25419 3.94435 4.16639 4.16536 4.16639C5.83203 4.16639 7.91536 3.16639 9.36536 1.89972C9.54191 1.74889 9.76649 1.66602 9.9987 1.66602C10.2309 1.66602 10.4555 1.74889 10.632 1.89972C12.0904 3.17472 14.1654 4.16639 15.832 4.16639C16.053 4.16639 16.265 4.25419 16.4213 4.41047C16.5776 4.56675 16.6654 4.77871 16.6654 4.99972V10.8331Z" />
    </Icon>
  )
}

function PlanMicIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M15.8346 8.33268V9.99935C15.8346 11.5464 15.2201 13.0302 14.1261 14.1241C13.0321 15.2181 11.5484 15.8327 10.0013 15.8327M10.0013 15.8327C8.45421 15.8327 6.97047 15.2181 5.87651 14.1241C4.78255 13.0302 4.16797 11.5464 4.16797 9.99935V8.33268M10.0013 15.8327V18.3327M10.0013 1.66602C9.33826 1.66602 8.70238 1.92941 8.23353 2.39825C7.76469 2.86709 7.5013 3.50297 7.5013 4.16602V9.99935C7.5013 10.6624 7.76469 11.2983 8.23353 11.7671C8.70238 12.236 9.33826 12.4993 10.0013 12.4993C10.6643 12.4993 11.3002 12.236 11.7691 11.7671C12.2379 11.2983 12.5013 10.6624 12.5013 9.99935V4.16602C12.5013 3.50297 12.2379 2.86709 11.7691 2.39825C11.3002 1.92941 10.6643 1.66602 10.0013 1.66602Z" />
    </Icon>
  )
}

function PlanCameraIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12.0846 3.33203H7.91797L5.83464 5.83203H3.33464C2.89261 5.83203 2.46868 6.00763 2.15612 6.32019C1.84356 6.63275 1.66797 7.05667 1.66797 7.4987V14.9987C1.66797 15.4407 1.84356 15.8646 2.15612 16.1772C2.46868 16.4898 2.89261 16.6654 3.33464 16.6654H16.668C17.11 16.6654 17.5339 16.4898 17.8465 16.1772C18.159 15.8646 18.3346 15.4407 18.3346 14.9987V7.4987C18.3346 7.05667 18.159 6.63275 17.8465 6.32019C17.5339 6.00763 17.11 5.83203 16.668 5.83203H14.168L12.0846 3.33203ZM10.0013 14.1654C10.8854 14.1654 11.7332 13.8142 12.3583 13.1891C12.9834 12.5639 13.3346 11.7161 13.3346 10.832C13.3346 9.94798 12.9834 9.10013 12.3583 8.47501C11.7332 7.84989 10.8854 7.4987 10.0013 7.4987C9.11725 7.4987 8.2694 7.84989 7.64428 8.47501C7.01916 9.10013 6.66797 9.94798 6.66797 10.832C6.66797 11.7161 7.01916 12.5639 7.64428 13.1891C8.2694 13.8142 9.11725 14.1654 10.0013 14.1654Z" />
    </Icon>
  )
}

/** Three dots, 44 × 44: the "More" button of a plan card. */
function PlanMoreIcon(props: IconProps) {
  return (
    <Icon size={44} fill="currentColor" {...props}>
      <path d="M23 23C23.5523 23 24 22.5523 24 22C24 21.4477 23.5523 21 23 21C22.4477 21 22 21.4477 22 22C22 22.5523 22.4477 23 23 23Z" />
      <path d="M30 23C30.5523 23 31 22.5523 31 22C31 21.4477 30.5523 21 30 21C29.4477 21 29 21.4477 29 22C29 22.5523 29.4477 23 30 23Z" />
      <path d="M16 23C16.5523 23 17 22.5523 17 22C17 21.4477 16.5523 21 16 21C15.4477 21 15 21.4477 15 22C15 22.5523 15.4477 23 16 23Z" />
    </Icon>
  )
}

/* -------------------------------------------------------------------------- */
/* Plan card header                                                            */
/* -------------------------------------------------------------------------- */

/** "Plans / 4 plans, 2 due today" with an action at the end. */
function PlanHeader({
  title,
  description,
  action,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
}) {
  return (
    <div
      data-slot="plan-header"
      className={cn("flex min-h-[42px] w-full items-start justify-between gap-3", className)}
      {...props}
    >
      <div className="flex min-w-0 flex-col gap-1.5">
        <h2 className="text-[21px] leading-6 font-normal text-foreground">{title}</h2>
        {description ? <p className="text-xs leading-none text-foreground">{description}</p> : null}
      </div>
      {action}
    </div>
  )
}

/** The violet text action at the end of a header ("Add a plan"). */
function PlanHeaderAction({ className, ...props }: ButtonPrimitive.Props) {
  return (
    <ButtonPrimitive
      data-slot="plan-header-action"
      className={cn(
        "-my-0.5 flex h-11 shrink-0 items-center rounded-full text-[15px] leading-[1.25] font-medium text-brand outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary",
        className
      )}
      {...props}
    />
  )
}

/** The 44px three-dot "More" button at the end of a header. */
function PlanMoreButton({ className, "aria-label": ariaLabel = "More", ...props }: ButtonPrimitive.Props) {
  return (
    <ButtonPrimitive
      data-slot="plan-more-button"
      aria-label={ariaLabel}
      className={cn(
        "-my-0.5 -mr-1.5 flex size-11 shrink-0 items-center justify-center rounded-full text-brand outline-none hover:bg-lavender/60 focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary",
        className
      )}
      {...props}
    >
      <PlanMoreIcon />
    </ButtonPrimitive>
  )
}

/* -------------------------------------------------------------------------- */
/* Tiles                                                                       */
/* -------------------------------------------------------------------------- */

const planTileVariants = cva(
  "flex w-full flex-col items-start overflow-hidden rounded-[24px] bg-lavender text-start text-foreground dark:bg-white/8",
  {
    variants: {
      padding: {
        /** 10px tall padding: a meal ("Breakfast"). */
        sm: "gap-1 px-[18px] py-2.5",
        /** 13px: a step to pick ("Log lunch at the same time"). */
        md: "gap-1 px-[18px] py-[13px]",
        /** 18px all round: what is due ("Due now"). */
        lg: "gap-1.5 p-[18px]",
        /** 20px all round: a note ("110 g is a guide"). */
        xl: "gap-1.5 p-5",
      },
    },
    defaultVariants: { padding: "sm" },
  }
)

/** The flat lavender tile meals, notes and steps sit in. */
function PlanTile({
  padding,
  className,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof planTileVariants>) {
  return <div data-slot="plan-tile" className={cn(planTileVariants({ padding }), className)} {...props} />
}

/** A tile you can press, for choices ("Plan dinner the day before"). */
function PlanTileButton({
  padding = "md",
  className,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof planTileVariants>) {
  return (
    <ButtonPrimitive
      data-slot="plan-tile"
      className={cn(
        planTileVariants({ padding }),
        "outline-none transition-colors hover:bg-[color-mix(in_oklch,var(--lavender),var(--brand)_6%)] focus-visible:ring-2 focus-visible:ring-brand/40 aria-pressed:ring-2 aria-pressed:ring-brand",
        className
      )}
      {...props}
    />
  )
}

/** 13px violet line over a tile's title ("Due now"). */
function PlanTileEyebrow({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p className={cn("text-[13px] leading-[1.25] font-medium text-brand dark:text-primary", className)} {...props} />
  )
}

/** 17px medium title ("Lunch"); `tone="brand"` is the 15px violet note title. */
function PlanTileTitle({
  tone = "default",
  className,
  ...props
}: React.ComponentProps<"p"> & { tone?: "default" | "brand" }) {
  return (
    <p
      className={cn(
        tone === "brand"
          ? "text-[15px] leading-[1.2] font-medium text-brand dark:text-primary"
          : "text-[17px] leading-[1.2] font-medium text-foreground",
        className
      )}
      {...props}
    />
  )
}

/** 14px line under a title; `tone="default"` for a note's body. */
function PlanTileText({
  tone = "subtle",
  className,
  ...props
}: React.ComponentProps<"p"> & { tone?: "subtle" | "default" }) {
  return (
    <p
      className={cn("text-sm leading-5", tone === "subtle" ? "text-subtle" : "text-foreground", className)}
      {...props}
    />
  )
}

/** A meal of the day: "Breakfast / Paneer bhurji, about 28 g protein". */
function MealCard({
  meal,
  detail,
  ...props
}: Omit<React.ComponentProps<typeof PlanTile>, "children"> & { meal: React.ReactNode; detail: React.ReactNode }) {
  return (
    <PlanTile padding="sm" {...props}>
      <PlanTileTitle>{meal}</PlanTileTitle>
      <PlanTileText>{detail}</PlanTileText>
    </PlanTile>
  )
}

/* -------------------------------------------------------------------------- */
/* Week strip                                                                  */
/* -------------------------------------------------------------------------- */

/**
 * The seven days of a plan week: solid where something was logged, an open
 * ring where the day is still open (press it to add to that day).
 */
function PlanWeekStrip({
  days,
  labels,
  onOpenDay,
  className,
  ...props
}: Omit<React.ComponentProps<"ol">, "children"> & {
  /** `true` for a logged day. */
  days: boolean[]
  /** Spoken name of each day; "Day 1" … by default. */
  labels?: string[]
  onOpenDay?: (index: number) => void
}) {
  return (
    <ol data-slot="plan-week-strip" className={cn("flex items-center gap-2 pt-2", className)} {...props}>
      {days.map((logged, i) => {
        const name = labels?.[i] ?? `Day ${i + 1}`
        return (
          <li key={i} className="flex">
            {logged ? (
              <span
                role="img"
                aria-label={`${name}, logged`}
                className="size-[26px] rounded-full border-[1.5px] border-brand bg-brand dark:border-primary dark:bg-primary"
              />
            ) : (
              <ButtonPrimitive
                aria-label={`${name}, open. Add a meal`}
                onClick={() => onOpenDay?.(i)}
                className="size-[26px] rounded-full border-[1.5px] border-brand/50 outline-none transition-colors hover:bg-brand/10 focus-visible:ring-2 focus-visible:ring-brand/40 dark:border-primary/50"
              />
            )}
          </li>
        )
      })}
    </ol>
  )
}

/* -------------------------------------------------------------------------- */
/* Glass cards over the plan: quick log and toast                              */
/* -------------------------------------------------------------------------- */

const rimMask: React.CSSProperties = {
  WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
  WebkitMaskComposite: "xor",
  maskComposite: "exclude",
}

/**
 * Frosted white card with an iridescent rose rim, floating over the plan
 * ("Quick log card", "Saved toast").
 */
function PlanGlassCard({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="plan-glass-card"
      className={cn(
        "relative isolate overflow-hidden rounded-[32px] bg-[linear-gradient(rgb(235_230_254/0.2),rgb(235_230_254/0.2)),linear-gradient(rgb(255_255_255/0.72),rgb(255_255_255/0.72))] text-foreground shadow-[0_14px_36px_rgb(20_0_56/0.38),inset_0_0_30px_rgb(66_0_128/0.2)] backdrop-blur-xl dark:bg-[rgb(30_16_51/0.82)]",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[conic-gradient(from_200deg,rgb(255_107_140/0.95),rgb(196_170_255),rgb(150_205_255),rgb(184_240_206),rgb(255_220_150),rgb(255_107_140/0.95))] p-[1.5px]"
        style={rimMask}
      />
      {children}
    </div>
  )
}

/**
 * Quick log for food: what you had, by typing or from your usual at this
 * hour, then Save. Pressing a usual chip fills it in.
 */
function FoodQuickLog({
  usual,
  onSave,
  onClose,
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "onSubmit"> & {
  usual: string[]
  onSave?: (meal: string) => void
  onClose?: () => void
}) {
  const [meal, setMeal] = React.useState("")
  const inputId = React.useId()
  return (
    <PlanGlassCard className="w-[354px]">
      <section
        role="dialog"
        aria-label="Log food"
        className={cn("flex flex-col gap-3.5 px-5 pt-[18px] pb-5", className)}
        {...props}
      >
        <header className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-brand dark:text-primary">
            <PlanCutleryIcon />
            <h2 className="text-lg leading-[1.25] font-medium text-foreground">Food</h2>
          </span>
          <ButtonPrimitive
            onClick={onClose}
            className="flex h-11 w-12 items-center justify-center rounded-full text-[15px] leading-[1.25] text-brand outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary"
          >
            Close
          </ButtonPrimitive>
        </header>

        <div className="flex h-[50px] items-center gap-2.5 rounded-full border border-white/22 bg-lavender pr-[18px] pl-3.5 text-brand dark:bg-white/10 dark:text-primary">
          <label htmlFor={inputId} className="sr-only">
            What did you have?
          </label>
          <input
            id={inputId}
            value={meal}
            onChange={(event) => setMeal(event.target.value)}
            placeholder="What did you have?"
            className="min-w-0 flex-1 bg-transparent text-[15px] leading-[1.25] text-foreground outline-none placeholder:text-foreground"
          />
          <ButtonPrimitive aria-label="Say it" className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
            <PlanMicIcon />
          </ButtonPrimitive>
          <ButtonPrimitive aria-label="Take a photo" className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
            <PlanCameraIcon />
          </ButtonPrimitive>
        </div>

        <p className="text-[13px] leading-[1.25] font-medium text-foreground">Your usual at this hour</p>
        <div className="flex flex-wrap gap-2">
          {usual.map((item) => (
            <ButtonPrimitive
              key={item}
              aria-pressed={meal === item}
              onClick={() => setMeal(item)}
              className="rounded-full bg-lavender px-3.5 py-[9px] text-sm leading-[1.25] text-foreground outline-none transition-colors hover:bg-[color-mix(in_oklch,var(--lavender),var(--brand)_6%)] focus-visible:ring-2 focus-visible:ring-brand/40 aria-pressed:bg-brand aria-pressed:text-white dark:bg-white/10"
            >
              {item}
            </ButtonPrimitive>
          ))}
        </div>

        <PredictButton block onClick={() => onSave?.(meal)}>
          Save
        </PredictButton>
      </section>
    </PlanGlassCard>
  )
}

/** "Lunch saved / About 24 g, 52 of 110 g today" with Undo and Edit. */
function PlanToast({
  title,
  description,
  actions,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
  actions?: { label: string; onClick?: () => void }[]
}) {
  return (
    <PlanGlassCard role="status" className={cn("rounded-[26px]", className)} {...props}>
      <div className="flex items-center justify-between px-[18px] py-3">
        <div className="flex flex-col gap-0.5 leading-[1.25] whitespace-nowrap text-foreground">
          <p className="text-[15px] font-medium">{title}</p>
          {description ? <p className="text-[13px]">{description}</p> : null}
        </div>
        {actions?.length ? (
          <div className="flex gap-[18px]">
            {actions.map((action) => (
              <ButtonPrimitive
                key={action.label}
                onClick={action.onClick}
                className="flex h-11 w-12 items-center justify-center rounded-full text-[15px] leading-[1.25] font-medium text-brand outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary"
              >
                {action.label}
              </ButtonPrimitive>
            ))}
          </div>
        ) : null}
      </div>
    </PlanGlassCard>
  )
}

export {
  PlanCalendarIcon,
  PlanCutleryIcon,
  FoodQuickLog,
  MealCard,
  PlanMoreIcon,
  PlanPersonIcon,
  PlanPillIcon,
  PlanGlassCard,
  PlanHeader,
  PlanHeaderAction,
  PlanMoreButton,
  PlanTile,
  PlanTileButton,
  PlanTileEyebrow,
  PlanTileText,
  PlanTileTitle,
  PlanToast,
  PlanWeekStrip,
  PlanPulseIcon,
  PlanShieldIcon,
  PlanSparkIcon,
  planTileVariants,
}
