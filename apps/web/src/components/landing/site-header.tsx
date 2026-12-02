"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import {
  ArrowBigLeft,
  ChevronDown, Equal, Menu, Search, ShoppingBag,
  Star
} from "lucide-react"

import { Tabs, TabsList, TabsTrigger } from "@workspace/ui/components/tabs"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@workspace/ui/components/navigation-menu"

import { buttonVariants } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"
import { Logo } from "@workspace/ui/predict/logo"

import { LandingContainer } from "./parts"


const headerTabs = [
  { value: "for-you", label: "For You", href: "/" },
  { value: "for-providers", label: "For Providers", href: "#providers" },
]

const siteLinks = [
  { label: "Products", href: "#products", hasMenu: true },
  { label: "Muscle Age Test", href: "#muscle-age-test", hasMenu: false },
  { label: "Research", href: "#research", hasMenu: false },
  { label: "Company", href: "#company", hasMenu: true },
]

const labelText = "text-xs leading-[18px] tracking-[0.09em] uppercase"

function HeaderTabs({ className }: { className?: string }) {
  return (
    <Tabs defaultValue="for-you" className={className}>
      <TabsList>
        {headerTabs.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value} nativeButton={false} render={<Link href={tab.href} />}>
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  )
}

/** Hide the link row while scrolling down; bring it back on the way up. */
function useHideOnScrollDown() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let lastY = window.scrollY
    let frame = 0

    const update = () => {
      frame = 0
      const y = window.scrollY
      const delta = y - lastY

      if (y <= 8) setHidden(false)
      else if (delta > 6) setHidden(true)
      else if (delta < -6) setHidden(false)

      lastY = y
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return hidden
}

function SiteLinks() {
  const hidden = useHideOnScrollDown()
  const navRef = useRef<HTMLElement>(null)

  return (
    <div
      className={cn(
        "hidden border-t transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none md:grid",
        hidden ? "grid-rows-[0fr]" : "grid-rows-[1fr]"
      )}
    >
      <nav ref={navRef} aria-label="Main" inert={hidden || undefined} className="overflow-hidden">
        <LandingContainer className="h-11 w-full flex items-center justify-center py-1">
          <NavigationMenuDemo anchor={navRef} />
        </LandingContainer>
      </nav>
    </div>
  )
}


const shopProducts = [
  {
    name: "Predict O",
    kind: "Biomarker",
    badge: "Invasive",
    rating: "4.8 (1,240)",
    description: "40 Biomarkers tested in single draw",
    price: "$120",
    image: "/landing/nav/shop-predict-o.jpg",
    href: "#predict-o",
  },
  {
    name: "Predict X",
    kind: "Biosensor",
    badge: "Non-invasive",
    rating: "4.7 (860)",
    description: "World’s First sENMG Wearable with Recovery",
    price: "$800",
    image: "/landing/nav/shop-predict-x.jpg",
    href: "#predict-x",
  },
  {
    name: "Predict +",
    kind: "Bio Supplement",
    badge: "Oral",
    rating: "4.6 (2,150)",
    description: "Muscle Intelligence in orange flavour",
    price: "$100",
    image: "/landing/nav/shop-predict-plus.jpg",
    href: "#predict-plus",
  },
]

const scienceProducts = [
  {
    name: "Science of Predict™", 
    image: "/landing/nav/lab-1.png",
    href: "#predict-o",
  },
  {
    name: "How Predict™ works", 
    image: "/landing/nav/lab-3.png",
    href: "#predict-x",
  },
  {
    name: "Muscle Intelligence", 
    image: "/landing/nav/lab-3.png",
    href: "#predict-plus",
  },
]


export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-[10px]">
      {/* Row 1: tabs, logo, actions */}
      <div>
        <LandingContainer className="relative grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-3">
          <div className="flex px-3 items-center">
            <HeaderTabs className="hidden md:flex" />

            {/* Small screens: the tabs and site links live behind a menu. */}
            <details className="group md:hidden">
              <summary
                aria-label="Open menu"
                className="flex size-10 cursor-pointer list-none items-center justify-center rounded-full text-foreground hover:bg-border/50 [&::-webkit-details-marker]:hidden"
              >
                <Equal className="size-5" aria-hidden />
              </summary>
              <div className="absolute inset-x-0 top-full border-b border-border bg-background px-4 pt-4 pb-6 shadow-lg">
                <HeaderTabs />
                <nav aria-label="Main" className="mt-4">
                  <ul className="flex flex-col">
                    {siteLinks.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          className="flex h-12 items-center justify-between border-b border-border text-base text-subtle hover:text-foreground"
                        >
                          {item.label}
                          {item.hasMenu ? <ChevronDown className="size-5" strokeWidth={1.5} aria-hidden /> : null}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </details>
          </div>

          <Link href="/" aria-label="PREDICT home" className="flex items-center text-foreground">
            <Logo aria-hidden className="h-10 pb-1 w-40" />
          </Link>

          <div className="flex pr-3 items-center justify-end gap-[3px]">
            <Link
              href="#search"
              aria-label="Search"
              className="hidden size-10 items-center justify-center rounded-full text-foreground hover:bg-border/50 sm:flex"
            >
              <Search className="size-5" aria-hidden />
            </Link>
            <Link
              href="#cart"
              aria-label="Cart"
              className="hidden size-10 items-center justify-center rounded-full text-foreground hover:bg-border/50 sm:flex"
            >
              <ShoppingBag className="size-5" aria-hidden />
            </Link>
            <Link
              href="#waitlist"
              className={cn(
                buttonVariants({ size: "default" }),
                "h-9 bg-brand px-4 text-xs text-white hover:bg-brand/90 sm:h-10 sm:px-7 sm:text-sm"
              )}
            >
              Get start 
            </Link>
          </div>
        </LandingContainer>
      </div>

      {/* Row 2: site links (md and up). Collapses on scroll down, returns on scroll up. */}
      <SiteLinks />
    </header>
  )
}
 

export function NavigationMenuDemo({ anchor }: { anchor: React.RefObject<HTMLElement | null> }) {
  return (
    // The popup is anchored to the whole nav row, not the trigger, so it spans the full width.
    <NavigationMenu
      positionerProps={{
        anchor,
        sideOffset: 0,
        collisionPadding: 0,
        positionMethod: "fixed",
        className: "w-(--anchor-width)",
      }}
      popupClassName="w-(--anchor-width) xs:w-(--anchor-width) rounded-none border-y border-border shadow-lg ring-0 data-starting-style:scale-100 data-ending-style:scale-100"
    >
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Shop</NavigationMenuTrigger>
          <NavigationMenuContent className="w-full py-4">
            <LandingContainer>
              <div className="flex gap-4  w-full">
                <ul className="grid h-fit gap-2">
                  <ListItem href="/#" title="Blood Test" />
                  <ListItem href="/#" title="Wearable" />
                  <ListItem href="/#" title="Supplement" />
                  <ListItem href="/#" title="Samples" />
                  <ListItem href="/#" title="Lifestyle" />
                  <ListItem href="/#" title="Bundles" />
                </ul>
                <ul className="grid min-w-0 lg:max-w-6xl pb-10 md:max-w-5xl ml-auto flex-1 grid-cols-3 gap-3">
                  {shopProducts.map((product) => (
                    <li key={product.name} className="min-w-0">
                      <NavigationMenuLink
                        render={<Link href={product.href} />}
                        className="group/tile flex-col items-stretch gap-0 rounded-none p-0 text-foreground hover:bg-transparent focus:bg-transparent"
                      >
                        <div className="relative aspect-[318/398] rounded-xl w-full overflow-hidden bg-muted">
                          <Image
                            src={product.image}
                            alt=""
                            fill
                            sizes="(min-width: 1440px) 318px, 22vw"
                            className="object-cover transition-transform duration-500 ease-out group-hover/tile:scale-[1.03] motion-reduce:transition-none"
                          />
                          <span
                            className={cn(
                              labelText,
                              "absolute top-6 left-6 inline-flex h-7 items-center rounded-full bg-foreground px-3 text-background"
                            )}
                          >
                            {product.badge}
                          </span>
                        </div>
                        <div className="flex flex-col gap-2 pt-4 text-[13px] leading-[19px]">
                          <div className="flex items-center justify-between gap-2">
                            <p className="truncate text-[17px] leading-[21px] tracking-[-0.015em]">
                              <span className="font-bold">{product.name}</span>{" "}
                              <span className="font-light">{product.kind}</span>
                            </p>
                            <p className="flex shrink-0 items-center gap-1">
                              <Star className="size-4 fill-current" strokeWidth={0} aria-hidden />
                              <span>
                                <span className="sr-only">Rated </span>
                                {product.rating}
                              </span>
                            </p>
                          </div>
                          <p>{product.description}</p>
                          <p>{product.price}</p>
                        </div>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </div>
            </LandingContainer>

          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem className="hidden md:flex">
          <NavigationMenuTrigger>Science</NavigationMenuTrigger>
          <NavigationMenuContent className="w-full py-4">
          <LandingContainer>
              <div className="flex gap-4  w-full">
                <ul className="grid h-fit gap-2">
                  <ListItem href="/#" title="Science of Predict™" />
                  <ListItem href="/#" title="How Predict™ works" />
                  <ListItem href="/#" title="Muscle Intelligence" />
                  <ListItem href="/#" title="Studies" />
                  <ListItem href="/#" title="Patents" /> 
                </ul>
                <ul className="grid min-w-0 lg:max-w-6xl pb-10 md:max-w-5xl ml-auto flex-1 grid-cols-3 gap-3">
                  {scienceProducts.map((product) => (
                    <li key={product.name} className="min-w-0">
                      <NavigationMenuLink
                        render={<Link href={product.href} />}
                        className="group/tile flex-col items-stretch gap-0 rounded-none p-0 text-foreground hover:bg-transparent focus:bg-transparent"
                      >
                        <div className="relative aspect-[16/9] rounded-xl w-full overflow-hidden bg-muted">
                          <Image
                            src={product.image}
                            alt=""
                            fill
                            sizes="(min-width: 1440px) 318px, 22vw"
                            className="object-cover transition-transform duration-500 ease-out group-hover/tile:scale-[1.03] motion-reduce:transition-none"
                          />
                           
                        </div>
                        <div className="flex flex-col gap-2 pt-4 text-[13px] leading-[19px]">
                          <div className="flex items-center justify-between gap-2">
                            <p className="truncate text-[17px] leading-[21px] tracking-[-0.015em]">
                              <span className="font-bold">{product.name}</span>{" "} 
                            </p> 
                          </div> 
                        </div>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </div>
            </LandingContainer>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink className={navigationMenuTriggerStyle()} render={<Link href="/#">Ecosystem</Link>} />
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink className={navigationMenuTriggerStyle()} render={<Link href="/#">About</Link>} />
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink className={navigationMenuTriggerStyle()} render={<Link href="/#">Join Waitlist</Link>} />
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}


function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink render={<Link href={href}><div className="flex flex-col text-sm">
        <div className="leading-none text-lg lg:text-2xl">{title}</div>
        <div className="text-muted-foreground">{children}</div>
      </div></Link>} />
    </li>
  )
}