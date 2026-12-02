import Image from "next/image"

import { cn } from "@workspace/ui/lib/utils"

import { LandingContainer } from "./parts"

/**
 * Media boxes are placed in percentages of the 837×565 Figma card, so each card scales as one piece.
 * The card is a size container: type is sized in `cqw` (with a floor for small screens).
 */
type Media = {
  src: string
  alt: string
  width: number
  height: number
  /** left, top, width, height as % of the card */
  box: [number, number, number, number]
  /** share of the card's width the image takes, for `sizes` */
  share: number
}

type Product = {
  name: string
  description: string
  tone: "dark" | "light"
  descriptionWidth: string
  media: Media[]
}

const SACHET = { src: "/landing/products-plus-sachet.png", width: 1059, height: 1600 }

const PRODUCTS: Product[] = [
  {
    name: "Assessment",
    description: "Muscle endurance test on the Predict+ knee device",
    tone: "dark",
    descriptionWidth: "w-[max(32.7cqw,180px)]",
    media: [
      {
        src: "/landing/products-assessment.png",
        alt: "The Predict+ knee device strapped above and below a knee",
        width: 1114,
        height: 1131,
        box: [33.455, 0, 66.546, 100],
        share: 0.67,
      },
    ],
  },
  {
    name: "X band",
    description: "Continuous muscle and recovery tracking",
    tone: "light",
    descriptionWidth: "w-[max(32.7cqw,180px)]",
    media: [
      {
        src: "/landing/products-x-band.png",
        alt: "The Predict X band, a violet-to-black knit band with the Predict X sensor",
        width: 1800,
        height: 1651,
        box: [28.78, 6.9, 111.84, 134.15],
        share: 1.12,
      },
    ],
  },
  {
    name: "App",
    description: "Your muscle score, trends and next step",
    tone: "light",
    descriptionWidth: "w-[max(28.2cqw,160px)]",
    media: [
      {
        src: "/landing/products-app.png",
        alt: "A hand holding a phone showing the Predict app home screen with steps and next-up plan",
        width: 1086,
        height: 1130,
        box: [35.13, 0, 64.87, 100],
        share: 0.65,
      },
    ],
  },
  {
    name: "Plus",
    description: "Monthly supplement for muscles and joints",
    tone: "dark",
    descriptionWidth: "w-[max(32.7cqw,180px)]",
    media: [
      { ...SACHET, alt: "", box: [58.55, 11.5, 32.86, 75.39], share: 0.33 },
      { ...SACHET, alt: "", box: [43.61, 11.86, 32.86, 75.39], share: 0.33 },
      { ...SACHET, alt: "Predict Plus supplement sachets", box: [48.27, 5.13, 38.83, 87.07], share: 0.39 },
    ],
  },
]

export function Products() {
  return (
    <section aria-labelledby="products-heading">
      <h2 id="products-heading" className="sr-only">
        Products
      </h2>
      <LandingContainer className="max-w-[1706px] py-3 md:px-[9px] xl:px-[9px]">
        <ul className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {PRODUCTS.map((product) => (
            <li
              key={product.name}
              className={cn(
                "@container relative isolate aspect-[837/565] overflow-hidden rounded-3xl lg:rounded-[29px]",
                product.tone === "dark" ? "bg-[#281710] text-white" : "bg-muted/30 text-brand dark:text-foreground"
              )}
            >
              {product.media.map((media, i) => {
                const [left, top, width, height] = media.box
                return (
                  <div
                    key={i}
                    className="absolute -z-10"
                    style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
                  >
                    <Image
                      src={media.src}
                      alt={media.alt}
                      aria-hidden={media.alt ? undefined : true}
                      fill
                      sizes={`(min-width: 1024px) ${Math.round(media.share * 50)}vw, ${Math.round(media.share * 100)}vw`}
                      className="rounded-lg object-cover"
                    />
                  </div>
                )
              })}

              <div className="absolute bottom-[max(6.2cqw,20px)] left-[max(5.35cqw,20px)] flex flex-col gap-[max(2.4cqw,10px)]">
                <h3 className="text-[max(6.86cqw,28px)] leading-none font-normal tracking-[-0.015em]">
                  <span className="block">Predict</span>
                  <span className="block">{product.name}</span>
                </h3>
                <p
                  className={cn(
                    "pl-[0.57cqw] text-[max(2.29cqw,14px)] leading-[1.28] tracking-[-0.005em] opacity-60",
                    product.descriptionWidth
                  )}
                >
                  {product.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </LandingContainer>
    </section>
  )
}
