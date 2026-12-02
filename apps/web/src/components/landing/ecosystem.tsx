import Image from "next/image"

import { cn } from "@workspace/ui/lib/utils"

import { BracketFrame } from "./parts"

type Photo = { src: string; alt: string }

/** Photos on the 7 × 7 grid, keyed by "row-col" (1-based). */
const PHOTOS: Record<string, Photo> = {
  "1-6": { src: "/landing/ecosystem-runner.jpg", alt: "Man running outdoors" },
  "2-3": { src: "/landing/ecosystem-supplements.jpg", alt: "Supplement capsules with a bowl of powder and fresh leaves" },
  "3-1": { src: "/landing/ecosystem-meditation.jpg", alt: "Person meditating beside an infinity pool" },
  "4-7": { src: "/landing/ecosystem-blood-tube.jpg", alt: "Blood sample tube resting on a lab report" },
  "5-2": { src: "/landing/ecosystem-yoga.jpg", alt: "Woman meditating in a cross-legged yoga pose" },
  "6-6": { src: "/landing/ecosystem-tablet.jpg", alt: "Doctor reviewing results on a tablet" },
  "7-3": { src: "/landing/ecosystem-runner-woman.jpg", alt: "Woman running on a forest trail" },
}

/** A grey tile that stays visible on small screens, so the photo grid fills evenly. */
const MOBILE_FILLER = "2-4"

type Tile = { key: string; outer: boolean; photo?: Photo; mobile: boolean }

/** Every cell of the 7 × 7 grid except the 3 × 3 centre, in row order. */
const TILES: Tile[] = Array.from({ length: 49 }, (_, i) => {
  const row = Math.floor(i / 7) + 1
  const col = (i % 7) + 1
  const key = `${row}-${col}`
  const photo = PHOTOS[key]
  return {
    key,
    outer: row === 1 || row === 7 || col === 1 || col === 7,
    photo,
    mobile: Boolean(photo) || key === MOBILE_FILLER,
  }
}).filter((_, i) => {
  const row = Math.floor(i / 7)
  const col = i % 7
  return !(row >= 2 && row <= 4 && col >= 2 && col <= 4)
})

export function Ecosystem() {
  return (
    <section
      aria-labelledby="ecosystem-heading"
      className="overflow-hidden border-y border-dashed border-border py-4 xl:py-0"
    >
      <div className="mx-auto grid w-full max-w-[1706px] grid-cols-2 gap-3 px-4 md:grid-cols-4 md:px-8 xl:grid-cols-7 xl:gap-[9.5px] xl:p-[13px]">
        <BracketFrame
          className={cn(
            "col-span-full flex flex-col rounded-[12px] bg-canvas p-6 md:p-10",
            "xl:col-span-3 xl:col-start-3 xl:row-span-3 xl:row-start-3 xl:px-[76px] xl:pt-[88px] xl:pb-[70px]",
            "xl:[&>span]:size-6"
          )}
        >
          <div className="flex max-w-[563px] flex-col gap-6">
            <h2
              id="ecosystem-heading"
              className="text-[28px] leading-[1.1] font-medium tracking-[-0.02em] text-balance text-foreground md:text-[36px]"
            >
              The Ecosystem
            </h2>
            <p className="text-base leading-6 text-foreground/90">
              Discover your natural talents and weaknesses, receive personalized training, and rebuild your strength
              and flexibility after injury. Using the latest technology, we don’t just collect data — we translate it
              into clear insight and context, helping you understand exactly what it means and reach your maximum
              potential.
            </p>
          </div>
          <p className="mt-16 max-w-[586px] text-[44px] leading-[0.9] tracking-[-0.052em] text-balance text-brand md:text-6xl xl:mt-auto xl:text-[56px] 2xl:text-[75.7px]">
            The future of muscle intelligence
          </p>
        </BracketFrame>

        {TILES.map((tile) => (
          <div
            key={tile.key}
            aria-hidden={tile.photo ? undefined : true}
            className={cn(
              "relative aspect-square overflow-hidden rounded-[24px] bg-canvas",
              !tile.mobile && "hidden xl:block",
              tile.photo
                ? tile.outer && "xl:opacity-40"
                : tile.outer
                  ? "xl:opacity-20"
                  : "xl:opacity-60"
            )}
          >
            {tile.photo ? (
              <Image
                src={tile.photo.src}
                alt={tile.photo.alt}
                fill
                sizes="(min-width: 1280px) 232px, (min-width: 768px) 25vw, 50vw"
                className="object-cover"
              />
            ) : null}
          </div>
        ))}
      </div>
    </section>
  )
}
