"use client"

import * as React from "react"
import { CircleCheck } from "lucide-react"

import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { Label } from "@workspace/ui/components/label"
import { cn } from "@workspace/ui/lib/utils"

type Field = "name" | "email"
type Errors = Partial<Record<Field, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(name: string, email: string): Errors {
  const errors: Errors = {}
  if (!name.trim()) errors.name = "Please enter your name."
  if (!email.trim()) errors.email = "Please enter your email address."
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = "Please enter a valid email address."
  return errors
}

/** The waitlist sign-up form, with inline validation and a local success state. */
export function WaitlistForm() {
  const [errors, setErrors] = React.useState<Errors>({})
  const [status, setStatus] = React.useState<"idle" | "submitting" | "done">("idle")
  const nameRef = React.useRef<HTMLInputElement>(null)
  const emailRef = React.useRef<HTMLInputElement>(null)
  const successRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (status === "done") successRef.current?.focus()
  }, [status])

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get("name") ?? "")
    const email = String(data.get("email") ?? "")

    const nextErrors = validate(name, email)
    setErrors(nextErrors)
    if (nextErrors.name) return nameRef.current?.focus()
    if (nextErrors.email) return emailRef.current?.focus()

    setStatus("submitting")
    // TODO: POST { name, email } to the waitlist API once it exists, e.g.
    //   await fetch("/api/waitlist", { method: "POST", body: JSON.stringify({ name, email }) })
    // and show an error state if it fails. Until then the sign-up is only acknowledged locally.
    setStatus("done")
  }

  if (status === "done") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="flex w-full flex-col items-center gap-3 text-center outline-none"
      >
        <CircleCheck aria-hidden className="size-10 text-brand" strokeWidth={1.5} />
        <p className="text-xl font-medium text-foreground">You&apos;re on the list</p>
        <p className="text-sm leading-[22px] text-muted-foreground">
          Thanks for joining. We&apos;ll email you as soon as early access opens.
        </p>
      </div>
    )
  }

  const fieldClass = "h-12 bg-input/30 pr-3 pl-6 text-sm"

  return (
    <form noValidate onSubmit={onSubmit} aria-label="Join the waitlist" className="w-full">
      <div className="flex flex-col gap-7 pb-6">
        <div className="flex flex-col gap-3">
          <Label htmlFor="waitlist-name" className="text-sm leading-[19px] font-medium text-foreground">
            Name
          </Label>
          <Input
            ref={nameRef}
            id="waitlist-name"
            name="name"
            autoComplete="name"
            placeholder="Arjun Vaidya"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "waitlist-name-error" : undefined}
            onChange={() => errors.name && setErrors((e) => ({ ...e, name: undefined }))}
            className={fieldClass}
          />
          <FieldError id="waitlist-name-error" message={errors.name} />
        </div>
        <div className="flex flex-col gap-3">
          <Label htmlFor="waitlist-email" className="text-sm leading-[19px] font-medium text-foreground">
            Email Address
          </Label>
          <Input
            ref={emailRef}
            id="waitlist-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="contact@predict.fit"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "waitlist-email-error" : undefined}
            onChange={() => errors.email && setErrors((e) => ({ ...e, email: undefined }))}
            className={fieldClass}
          />
          <FieldError id="waitlist-email-error" message={errors.email} />
        </div>
      </div>
      <Button
        type="submit"
        disabled={status === "submitting"}
        className="h-12 w-full bg-brand px-8 text-sm font-medium text-white hover:bg-brand/90"
      >
        {status === "submitting" ? "Joining…" : "Join Waitlist"}
      </Button>
    </form>
  )
}

function FieldError({ id, message }: { id: string; message?: string }) {
  // Always rendered so the live region exists before the message is added and gets announced.
  return (
    <p id={id} aria-live="polite" className={cn("-mt-1 ps-6 text-xs text-destructive", !message && "sr-only")}>
      {message}
    </p>
  )
}
