import { Burst } from "@/src/components/landing/burst"
import { Ecosystem } from "@/src/components/landing/ecosystem"
import { FourSteps } from "@/src/components/landing/four-steps"
import { Hero } from "@/src/components/landing/hero"
import { Journal } from "@/src/components/landing/journal"
import { Logos } from "@/src/components/landing/logos"
import { Products } from "@/src/components/landing/products"

import { Statement } from "@/src/components/landing/statement"
import { Stats } from "@/src/components/landing/stats"
import { VideoSection } from "@/src/components/landing/video-section"
import { Waitlist } from "@/src/components/landing/waitlist"

// The landing page, Figma 1354:5416 ("Desktop - 2"), section by section in reading order.
export default function Page() {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      
      <main className="flex flex-col">
        <Hero />
        <Logos />
        <VideoSection />
        <Statement />
        <Stats />
        <Products />
        <Ecosystem />
        <Burst />
        <Journal />
        <FourSteps />
        <Waitlist />
      </main>
      
    </div>
  )
}
