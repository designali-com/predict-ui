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

export function GlassPopupMatchWidth() {
  const popup = useGlassPopup({ matchWidth: true })

  return (
    <Popover>
      <PopoverTrigger
        data-glass-host=""
        className="inline-flex h-12 w-72 cursor-pointer items-center justify-between rounded-full border border-black/10 bg-white/60 px-5 text-sm font-semibold text-neutral-900 outline-none focus-visible:ring-2 focus-visible:ring-ring data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 dark:border-white/15 dark:bg-white/10 dark:text-white"
      >
        <GlassPopupAnchor popup={popup} />
        <span>Next draw</span>
        <span className="font-normal opacity-70">Tue, 8:30</span>
      </PopoverTrigger>
      <PopoverContent
        data-glass-popup=""
        data-glass-skip=""
        sideOffset={12}
        className="rounded-3xl p-5 text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 dark:text-white"
      >
        <GlassPopupSurface popup={popup} />
        <div data-glass-list="" className="flex flex-col gap-1">
          <PopoverTitle data-glass-item="" className="text-base font-semibold">
            Fasting draw
          </PopoverTitle>
          <PopoverDescription
            data-glass-item=""
            className="text-sm text-inherit"
          >
            No food for 10 hours before. Water is fine.
          </PopoverDescription>
          <p data-glass-item="" className="text-sm opacity-70">
            Clinic on 4th Street
          </p>
        </div>
      </PopoverContent>
    </Popover>
  )
}
