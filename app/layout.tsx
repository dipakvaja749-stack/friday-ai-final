

import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import LayoutWrapper from "@/components/layout-wrapper";
import { StreamProvider } from "@/components/stream-context";
import { SessionProvider } from "next-auth/react";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Friday AI",
  description: "Friday AI — your smart AI chat assistant.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${geist.variable}`}>
      <body
        className={`${geist.className} bg-background text-foreground antialiased`}
      >
        <SessionProvider>
        <LayoutWrapper>
          <StreamProvider>{children}</StreamProvider>
        </LayoutWrapper>
        </SessionProvider>
      </body>
    </html>
  );
}