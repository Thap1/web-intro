import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { Toaster } from "@/components/ui/sonner"
import "./globals.css"

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Lê Huyền | Senior Tester Portfolio",
  description: "Senior Tester với 5+ năm kinh nghiệm trong Automation & Manual Testing. Portfolio với test coverage >80%.",
  keywords: ["QA Engineer", "Tester", "Automation Testing", "Playwright", "Vietnam"],
  authors: [{ name: "Lê Huyền" }],
  openGraph: {
    title: "Lê Huyền | Senior Tester Portfolio",
    description: "Senior Tester với 5+ năm kinh nghiệm trong Automation & Manual Testing",
    type: "website",
    locale: "vi_VN",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  )
}
