"use client"

import * as React from "react"
import { Field, FieldDescription, FieldError, FieldLabel } from "@ui-sdk/react/field"
import { Input } from "@ui-sdk/react/input"
import { OTPInput, OTPInputGroup, OTPInputSlot } from "@ui-sdk/react/otp-input"
import { SearchIcon } from "lucide-react"
import { cn } from "cn"

// Form fields of the app flows, on ui-sdk's Field, Input and OTP Input: a
// 13px label inset over a 48px pill, helper text under it.

function AppField({ className, ...props }: React.ComponentProps<typeof Field>) {
  return <Field className={cn("flex w-full flex-col gap-1.5", className)} {...props} />
}

function AppFieldLabel({ className, ...props }: React.ComponentProps<typeof FieldLabel>) {
  return (
    <FieldLabel
      className={cn("ps-6 text-[13px] leading-[1.25] font-medium text-subtle", className)}
      {...props}
    />
  )
}

function AppFieldDescription({ className, ...props }: React.ComponentProps<typeof FieldDescription>) {
  return (
    <FieldDescription
      className={cn("ps-6 text-[13px] leading-[1.25] text-subtle", className)}
      {...props}
    />
  )
}

function AppFieldError({ className, ...props }: React.ComponentProps<typeof FieldError>) {
  return (
    <FieldError
      className={cn("ps-6 text-[13px] leading-[1.25] text-destructive", className)}
      {...props}
    />
  )
}

const inputClass =
  "h-12 w-full rounded-full border border-black/10 bg-background px-6 text-sm text-foreground outline-none transition-colors placeholder:text-subtle focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/20 data-[invalid]:border-destructive dark:border-white/15"

/** The 48px pill input. */
function AppInput({ className, ...props }: React.ComponentProps<typeof Input>) {
  return <Input className={cn(inputClass, className)} {...props} />
}

/** A pill input with a fixed text before the value, such as "+91". */
function AppPrefixInput({
  prefix,
  className,
  ...props
}: React.ComponentProps<typeof Input> & { prefix: React.ReactNode }) {
  return (
    <div className={cn("relative w-full", className)}>
      <span className="pointer-events-none absolute inset-y-0 start-6 flex items-center text-sm text-subtle">
        {prefix}
      </span>
      <Input className={cn(inputClass, "ps-[60px]")} {...props} />
    </div>
  )
}

/** The pill search box ("Search by name"). */
function AppSearchInput({ className, ...props }: React.ComponentProps<typeof Input>) {
  return (
    <div className={cn("relative w-full", className)}>
      <SearchIcon
        aria-hidden="true"
        className="pointer-events-none absolute start-5 top-1/2 size-4 -translate-y-1/2 text-subtle"
      />
      <Input type="search" className={cn(inputClass, "h-12 ps-11")} {...props} />
    </div>
  )
}

/**
 * The six code cells: 43 × 52 tinted tiles, the one typing goes to outlined in
 * violet. `invalid` outlines every filled cell in red (or amber with
 * `invalidTone="warning"`).
 */
function CodeInput({
  length = 6,
  invalid = false,
  invalidTone = "danger",
  highlight,
  className,
  ...props
}: Omit<React.ComponentProps<typeof OTPInput>, "maxLength" | "children"> & {
  length?: number
  invalid?: boolean
  /** Colour of the `invalid` outline: red by default, amber (`warning`) for a code that can be retried. */
  invalidTone?: "danger" | "warning"
  /** Outline this cell without focus, to show where typing goes in a static picture. */
  highlight?: number
}) {
  return (
    <OTPInput maxLength={length} className={cn("w-[290px] max-w-full", className)} {...props}>
      <OTPInputGroup className="flex w-full items-start justify-between">
        {Array.from({ length }, (_, index) => (
          <OTPInputSlot
            key={index}
            index={index}
            data-invalid={invalid ? "" : undefined}
            data-highlight={highlight === index ? "" : undefined}
            className={cn(
              "relative flex h-[52px] w-[43px] items-center justify-center rounded-[16px] border-[1.5px] border-transparent bg-tint text-xl leading-[1.25] text-foreground transition-colors data-[active]:border-brand data-[highlight]:border-brand data-[fake-caret]:after:h-6 data-[fake-caret]:after:w-px data-[fake-caret]:after:animate-pulse data-[fake-caret]:after:bg-brand dark:data-[active]:border-primary",
              invalidTone === "warning"
                ? "data-[filled]:data-[invalid]:border-warning"
                : "data-[filled]:data-[invalid]:border-destructive"
            )}
          />
        ))}
      </OTPInputGroup>
    </OTPInput>
  )
}

export {
  AppField,
  AppFieldDescription,
  AppFieldError,
  AppFieldLabel,
  AppInput,
  AppPrefixInput,
  AppSearchInput,
  CodeInput,
}
