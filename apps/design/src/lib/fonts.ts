import { Inter } from "next/font/google"

/**
 * Inter, the only PREDICT typeface. `globals.css` maps every font utility
 * (`font-sans`, `font-display`, `font-serif`, `font-mono`) to `--font-inter`.
 */
export const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})
