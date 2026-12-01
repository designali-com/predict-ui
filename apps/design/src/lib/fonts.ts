import { Inter } from "next/font/google"
import localFont from "next/font/local"

export const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

/** Neue Montreal, the typeface of the PREDICT app screens (`font-app`). */
export const fontApp = localFont({
  variable: "--font-neue",
  display: "swap",
  src: [
    { path: "../fonts/NeueMontreal-Light.otf", weight: "300", style: "normal" },
    { path: "../fonts/NeueMontreal-Regular.otf", weight: "400", style: "normal" },
    { path: "../fonts/NeueMontreal-Medium.otf", weight: "500", style: "normal" },
    { path: "../fonts/NeueMontreal-Bold.otf", weight: "700", style: "normal" },
  ],
})
