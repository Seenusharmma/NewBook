import type { Metadata } from "next";
import { Playfair_Display, Inter, Merriweather } from "next/font/google";
import { AppProvider } from '@/components/providers/AppProvider'
import "./globals.css";

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

const merriweather = Merriweather({
  variable: '--font-merriweather',
  weight: ['300', '400', '700'],
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: "BookVerse - Modern Book Reading Platform",
  description: "Read, highlight, and annotate your favorite books with our beautiful digital reading experience.",
  keywords: ["books", "reading", "pdf", "highlighting", "annotations"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${inter.variable} ${merriweather.variable} antialiased`}
      >
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
