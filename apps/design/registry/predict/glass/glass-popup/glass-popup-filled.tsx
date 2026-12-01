"use client"

import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@ui-sdk/react/popover"

import {
  GlassPopupAnchor,
  GlassPopupSurface,
  useGlassPopup,
} from "@workspace/ui/components/liquid-glass/glass-popup"

export function GlassPopupFilled() {
  const popup = useGlassPopup()

  return (
    <Popover>
      <PopoverTrigger
        data-glass-host=""
        data-glass-fill=""
        data-glass-glow="off"
        className="inline-flex h-10 cursor-pointer items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <GlassPopupAnchor popup={popup} />
        <span>Why fast?</span>
      </PopoverTrigger>
      <PopoverContent
        data-glass-popup=""
        data-glass-skip=""
        sideOffset={12}
        className="w-64 rounded-3xl p-5 text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 dark:text-white"
      >
        <GlassPopupSurface popup={popup} />
        <div data-glass-list="" className="flex flex-col gap-1">
          <PopoverTitle data-glass-item="" className="text-base font-semibold">
            Fasting
          </PopoverTitle>
          <PopoverDescription
            data-glass-item=""
            className="text-sm text-inherit"
          >
            A meal raises glucose and triglycerides for hours.
          </PopoverDescription>
        </div>
      </PopoverContent>
    </Popover>
  )
}
