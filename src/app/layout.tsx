import type { Metadata } from "next";
import { OPEN_SANS, IBM_PLEX_MONO } from '@/lib/fonts';
import { ThemeProvider } from 'next-themes'
import "./globals.css";
import { homePage } from "@/data/meta-data";


export const metadata: Metadata = homePage.metadata

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en"
      suppressHydrationWarning>
      <body
        className={`${OPEN_SANS.variable} ${IBM_PLEX_MONO.variable} font-sans antialiased h-screen`}
      >
        <ThemeProvider attribute="class">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
