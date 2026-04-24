import "./globals.css"
import { ClerkProvider } from "@clerk/nextjs"
import { Space_Grotesk, Sora } from "next/font/google"

const space = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"]
})

const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"]
})

export const metadata = {
  title: "Rando - Meet someone new instantly",
  description:
    "Rando connects you with real people across the world for spontaneous video conversations. No pressure. No filters. Just real connection.",
  openGraph: {
    title: "Rando",
    description:
      "Meet new people instantly through spontaneous video conversations.",
    images: [
      {
        url: "/images/rando.png",
        width: 1200,
        height: 630,
        alt: "Rando"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Rando",
    description:
      "Spontaneous video conversations with real people worldwide.",
    images: ["/images/rando.png"]
  }
}

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${space.className} bg-[#0b0014] text-white`}>
          {children}
        </body>
      </html>
    </ClerkProvider>
  )
}