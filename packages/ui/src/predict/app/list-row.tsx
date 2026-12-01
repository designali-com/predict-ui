"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cn } from "cn"

import { ChevronRightIcon } from "./icons"

// Rows inside a surface card: "Dr. Mehta  ›", "Resting heart rate  58 bpm  ›".

/** A column of rows. `divided` draws hairlines between them, as in metric lists. */
function ListGroup({
  divided = false,
  className,
  ...props
}: React.ComponentProps<"div"> & { divided?: boolean }) {
  return (
    <div
      data-slot="list-group"
      role="list"
      className={cn(
        "flex flex-col",
        divided && "divide-y divide-brand/8 dark:divide-white/10",
        className
      )}
      {...props}
    />
  )
}

type ListRowProps = Omit<ButtonPrimitive.Props, "title" | "value"> & {
  /** An `IconTile`, a `PersonAvatar`, a glyph. */
  leading?: React.ReactNode
  title: React.ReactNode
  /** One line, or several (each its own line). */
  description?: React.ReactNode | React.ReactNode[]
  /** Text at the end, grey ("Book", "2 coming up"). */
  meta?: React.ReactNode
  /** A reading at the end, large ("58"), with its `unit` ("bpm"). */
  value?: React.ReactNode
  unit?: React.ReactNode
  /** Anything else at the end, before the chevron. */
  trailing?: React.ReactNode
  /** Show the chevron. Defaults to true when the row does something. */
  chevron?: boolean
  /** Render as plain content instead of a button. */
  static?: boolean
  /** 7px instead of 12px above and below, as in report lists. */
  dense?: boolean
  /** Restyle the reading and its unit (Figma uses 18px / 13px in metric lists). */
  valueClassName?: string
  unitClassName?: string
}

function ListRow({
  leading,
  title,
  description,
  meta,
  value,
  unit,
  trailing,
  chevron,
  static: isStatic = false,
  dense = false,
  valueClassName,
  unitClassName,
  className,
  ...props
}: ListRowProps) {
  const lines = Array.isArray(description) ? description : description ? [description] : []
  const showChevron = chevron ?? !isStatic
  const content = (
    <>
      {leading}
      <span className="flex min-w-0 flex-1 flex-col text-start">
        <span className="text-base leading-[1.25] text-foreground">{title}</span>
        {lines.map((line, index) => (
          <span key={index} className="text-[13px] leading-[1.3] text-subtle">
            {line}
          </span>
        ))}
      </span>
      {meta ? <span className="shrink-0 text-[15px] leading-[1.25] text-subtle">{meta}</span> : null}
      {value !== undefined ? (
        <span className="flex shrink-0 items-baseline gap-1 text-foreground">
          <span className={cn("text-[19px] leading-none font-medium tabular-nums", valueClassName)}>{value}</span>
          {unit ? <span className={cn("text-xs text-subtle", unitClassName)}>{unit}</span> : null}
        </span>
      ) : null}
      {trailing}
      {showChevron ? <ChevronRightIcon className="shrink-0 text-faint" /> : null}
    </>
  )
  const rowClass = cn(
    "flex w-full items-center gap-3 px-2 outline-none",
    dense ? "py-[7px]" : "py-3",
    !isStatic && "rounded-[20px] transition-colors hover:bg-lavender/40 focus-visible:ring-2 focus-visible:ring-brand/40",
    className
  )

  if (isStatic) {
    return (
      <div data-slot="list-row" role="listitem" className={rowClass}>
        {content}
      </div>
    )
  }

  return (
    <div role="listitem" className="contents">
      <ButtonPrimitive data-slot="list-row" className={rowClass} {...props}>
        {content}
      </ButtonPrimitive>
    </div>
  )
}

export { ListGroup, ListRow, type ListRowProps }
