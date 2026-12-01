import type { Metadata } from "next"

import { ScreensGallery } from "@/src/components/screens/screens-gallery"

export const metadata: Metadata = {
  title: "Screens",
  description: "The PREDICT app flows, built with the PREDICT app kit.",
}

export default function ScreensPage() {
  return <ScreensGallery />
}
