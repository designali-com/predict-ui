"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@ui-sdk/react/collapsible"
import { Input } from "@ui-sdk/react/input"
import { Tabs, TabsList, TabsTab } from "@ui-sdk/react/tabs"
import {
  CameraIcon,
  EllipsisVerticalIcon,
  EqualIcon,
  MessageCircleMoreIcon,
  MessageCirclePlusIcon,
  MicIcon,
  PlusIcon,
} from "lucide-react"
import { cn } from "cn"

import { ChevronRightIcon, PredictMark } from "./icons"
import { PredictButton } from "./predict-button"

// Predict AI (Figma "Proposed AI"): the mode switch, the thread, suggestions,
// sources and the composer over the dock.

/** Predict's mark, white on a violet disc: the AI in the thread (20px) and the thread header (40px). */
function ChatAvatar({
  size = "sm",
  className,
  ...props
}: React.ComponentProps<"span"> & { size?: "sm" | "md" }) {
  return (
    <span
      data-slot="chat-avatar"
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-brand text-white",
        size === "sm" ? "size-5" : "size-10",
        className
      )}
      {...props}
    >
      <PredictMark className={size === "sm" ? "h-2 w-[7px]" : "h-4 w-[14px]"} />
    </span>
  )
}

/** The 48px outlined circle at the ends of the AI top bar. */
function ChatIconButton({ className, ...props }: ButtonPrimitive.Props) {
  return (
    <ButtonPrimitive
      data-slot="chat-icon-button"
      className={cn(
        "flex size-12 shrink-0 items-center justify-center rounded-full border border-black/10 bg-background text-foreground outline-none transition-colors hover:bg-tint focus-visible:ring-2 focus-visible:ring-brand/40 dark:border-white/15",
        className
      )}
      {...props}
    />
  )
}

/** Menu at the start, the mode switch (or nothing) in the middle, `end` at the end. 55px from the top. */
function ChatTopBar({
  center,
  end,
  onMenu,
  className,
  ...props
}: React.ComponentProps<"header"> & { center?: React.ReactNode; end?: React.ReactNode; onMenu?: () => void }) {
  return (
    <header
      data-slot="chat-top-bar"
      className={cn("relative z-20 flex shrink-0 items-center justify-between px-[27px] pt-[55px]", className)}
      {...props}
    >
      <ChatIconButton aria-label="Conversations" onClick={onMenu}>
        <EqualIcon size={20} strokeWidth={1} absoluteStrokeWidth />
      </ChatIconButton>
      {center}
      {end ?? <span className="size-12" />}
    </header>
  )
}

type ChatMode = "chat" | "voice" | "camera"

const modes: { value: ChatMode; label: string; Icon: typeof MicIcon }[] = [
  { value: "chat", label: "Chat", Icon: MessageCirclePlusIcon },
  { value: "voice", label: "Voice", Icon: MicIcon },
  { value: "camera", label: "Camera", Icon: CameraIcon },
]

/** Chat, voice or camera: three round tabs in a white pill, on ui-sdk's Tabs. */
function ChatModeSwitch({
  className,
  ...props
}: Omit<React.ComponentProps<typeof Tabs>, "children">) {
  return (
    <Tabs defaultValue="chat" className={className} {...props}>
      <TabsList
        aria-label="How to ask"
        className="flex h-10 items-center gap-1 rounded-full border border-[#dedede] bg-background p-[3px] dark:border-white/15"
      >
        {modes.map(({ value, label, Icon }) => (
          <TabsTab
            key={value}
            value={value}
            aria-label={label}
            className="flex size-[31px] items-center justify-center rounded-full text-foreground outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/40 data-selected:bg-brand data-selected:text-white data-selected:shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)]"
          >
            <Icon size={17} strokeWidth={1} absoluteStrokeWidth />
          </TabsTab>
        ))}
      </TabsList>
    </Tabs>
  )
}

/** The white 345 × 65 card: the topic of a thread ("Sleep last night"), or a suggestion. */
const chatCardClass =
  "rounded-[24px] bg-background shadow-[inset_0_-1px_8px_rgb(0_0_0/0.1)] dark:shadow-[inset_0_-1px_8px_rgb(255_255_255/0.1)]"

/** What the thread is about, with its menu. */
function ChatThreadHeader({
  title,
  onMore,
  className,
  ...props
}: React.ComponentProps<"div"> & { title: React.ReactNode; onMore?: () => void }) {
  return (
    <div
      data-slot="chat-thread-header"
      className={cn(chatCardClass, "flex h-[65px] items-center gap-[11px] ps-3.5 pe-3", className)}
      {...props}
    >
      <ChatAvatar size="md" />
      <h2 className="min-w-0 flex-1 truncate text-base leading-5 text-foreground">{title}</h2>
      <ButtonPrimitive
        aria-label="Thread options"
        onClick={onMore}
        className="flex size-8 items-center justify-center rounded-full text-brand outline-none hover:bg-tint focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary"
      >
        <EllipsisVerticalIcon size={24} strokeWidth={1} absoluteStrokeWidth fill="currentColor" />
      </ButtonPrimitive>
    </div>
  )
}

/** A question Predict suggests, with why it suggests it. */
function ChatSuggestion({
  title,
  description,
  className,
  ...props
}: Omit<ButtonPrimitive.Props, "title"> & { title: React.ReactNode; description?: React.ReactNode }) {
  return (
    <ButtonPrimitive
      data-slot="chat-suggestion"
      className={cn(
        chatCardClass,
        "flex h-[65px] w-full items-center gap-[11px] px-3.5 text-start outline-none transition-colors hover:bg-tint focus-visible:ring-2 focus-visible:ring-brand/40",
        className
      )}
      {...props}
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#efefef] text-foreground dark:bg-white/10">
        <MessageCircleMoreIcon size={20} strokeWidth={1} absoluteStrokeWidth />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="text-base leading-5 text-foreground">{title}</span>
        {description ? (
          <span className="truncate text-xs leading-5 text-foreground/60">{description}</span>
        ) : null}
      </span>
    </ButtonPrimitive>
  )
}

/** What the question came from ("From Today: daily brief"), and a way to drop it. */
function ChatContextChip({
  label,
  onRemove,
  className,
  ...props
}: React.ComponentProps<"div"> & { label: React.ReactNode; onRemove?: () => void }) {
  return (
    <div
      data-slot="chat-context-chip"
      className={cn(
        "inline-flex items-start gap-2 rounded-full bg-lavender/60 px-3.5 py-2 text-[13px] leading-[18px] whitespace-nowrap",
        className
      )}
      {...props}
    >
      <span className="font-medium text-brand dark:text-primary">{label}</span>
      <button type="button" onClick={onRemove} className="rounded-sm text-foreground/70 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand/40">
        Remove
      </button>
    </div>
  )
}

/** What the person wrote: a lavender bubble on the right, its time under it. */
function ChatUserMessage({
  time,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { time?: React.ReactNode }) {
  return (
    <div data-slot="chat-user-message" className={cn("flex w-full flex-col items-end gap-1", className)} {...props}>
      <p className="max-w-[300px] rounded-[20px] bg-lavender px-4 py-[11px] text-base leading-[21px] text-foreground">
        {children}
      </p>
      {time ? <span className="text-[13px] leading-4 text-foreground/75">{time}</span> : null}
    </div>
  )
}

/** Predict's reply: the mark, then a column of text, sources and cards, 12px apart. */
function ChatAiMessage({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="chat-ai-message" className={cn("flex w-full items-start gap-3", className)} {...props}>
      <ChatAvatar />
      <div className="flex min-w-0 flex-1 flex-col items-start gap-3">{children}</div>
    </div>
  )
}

/** A paragraph of the reply. `tone="muted"` is the 14px grey aside. */
function ChatText({
  tone = "default",
  className,
  ...props
}: React.ComponentProps<"p"> & { tone?: "default" | "muted" }) {
  return (
    <p
      data-slot="chat-text"
      className={cn(
        "text-foreground",
        tone === "default" ? "text-base leading-[21px]" : "text-sm leading-[18px] opacity-75",
        className
      )}
      {...props}
    />
  )
}

/** The white card inside a reply ("Your next step", "Saved to Tue 24 Nov"). */
function ChatCard({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="chat-card"
      className={cn(chatCardClass, "flex w-full flex-col items-start gap-3 overflow-hidden p-4", className)}
      {...props}
    />
  )
}

/** Where an answer comes from. Wrap the reply and its `ChatSourcesPanel` so the trigger opens the panel. */
function ChatSources(props: React.ComponentProps<typeof Collapsible>) {
  return <Collapsible data-slot="chat-sources" {...props} />
}

/** "Apple Watch, last night ⌄": the lavender pill that opens the sources. */
function ChatSourcesTrigger({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof CollapsibleTrigger>, "children"> & { children?: React.ReactNode }) {
  return (
    <CollapsibleTrigger
      data-slot="chat-sources-trigger"
      className={cn(
        "group/sources inline-flex items-center gap-2 rounded-full bg-lavender/60 py-3 ps-4 pe-3 text-sm leading-5 font-medium whitespace-nowrap text-brand outline-none transition-colors hover:bg-lavender focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary",
        className
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="rotate-90 transition-transform group-data-open/sources:-rotate-90" />
    </CollapsibleTrigger>
  )
}

/** The sources, opened from `ChatSourcesTrigger`: a white card of `ChatSourceRow`s and how sure. */
function ChatSourcesPanel({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CollapsiblePanel>) {
  return (
    <CollapsiblePanel
      data-slot="chat-sources-panel"
      className={cn(
        chatCardClass,
        "flex w-full flex-col gap-1 overflow-hidden px-1.5 py-2",
        className
      )}
      {...props}
    >
      {children}
    </CollapsiblePanel>
  )
}

/** One source: the device's icon on lavender, what was read, where from. */
function ChatSourceRow({
  icon,
  title,
  source,
  className,
  ...props
}: Omit<ButtonPrimitive.Props, "title"> & {
  icon: React.ReactNode
  title: React.ReactNode
  source?: React.ReactNode
}) {
  return (
    <ButtonPrimitive
      data-slot="chat-source-row"
      className={cn(
        "flex w-full items-center gap-3 rounded-[20px] px-2 py-3 text-start outline-none transition-colors hover:bg-tint focus-visible:ring-2 focus-visible:ring-brand/40",
        className
      )}
      {...props}
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-[20px] bg-lavender text-brand dark:text-primary">
        {icon}
      </span>
      <span className="min-w-0 flex-1 text-[15px] text-foreground">{title}</span>
      {source ? <span className="shrink-0 text-sm text-subtle">{source}</span> : null}
      <ChevronRightIcon className="shrink-0 text-faint" />
    </ButtonPrimitive>
  )
}

/** A violet link with a chevron ("Keep this question open ›"). */
function ChatLink({ className, children, ...props }: ButtonPrimitive.Props) {
  return (
    <ButtonPrimitive
      data-slot="chat-link"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm py-3 text-sm leading-5 font-medium text-brand outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-brand/40 dark:text-primary",
        className
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon />
    </ButtonPrimitive>
  )
}

/** Add, type, or speak: the row over the dock. */
function ChatComposer({
  placeholder = "Ask anything",
  onAdd,
  onVoice,
  className,
  inputProps,
  ...props
}: React.ComponentProps<"div"> & {
  placeholder?: string
  onAdd?: () => void
  onVoice?: () => void
  inputProps?: React.ComponentProps<typeof Input>
}) {
  return (
    <div data-slot="chat-composer" className={cn("flex items-center justify-between gap-2", className)} {...props}>
      <PredictButton variant="soft" size="icon-lg" aria-label="Add" onClick={onAdd}>
        <PlusIcon size={24} strokeWidth={1} absoluteStrokeWidth />
      </PredictButton>
      <Input
        aria-label={placeholder}
        placeholder={placeholder}
        className="h-12 w-[236px] min-w-0 rounded-full bg-[#efefef] px-6 text-sm text-foreground shadow-[inset_0_-1px_8px_rgb(0_0_0/0.1)] outline-none placeholder:text-foreground/70 focus-visible:ring-2 focus-visible:ring-brand/30 dark:bg-white/10"
        {...inputProps}
      />
      <PredictButton variant="soft" size="icon-lg" aria-label="Speak" onClick={onVoice}>
        <MicIcon size={18} strokeWidth={1} absoluteStrokeWidth />
      </PredictButton>
    </div>
  )
}

export {
  ChatAiMessage,
  ChatAvatar,
  ChatCard,
  ChatComposer,
  ChatContextChip,
  ChatIconButton,
  ChatLink,
  ChatModeSwitch,
  ChatSourceRow,
  ChatSources,
  ChatSourcesPanel,
  ChatSourcesTrigger,
  ChatSuggestion,
  ChatText,
  ChatThreadHeader,
  ChatTopBar,
  ChatUserMessage,
  type ChatMode,
}
