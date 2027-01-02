

// import type { Metadata } from "next";
// import { Geist } from "next/font/google";
// import "./globals.css";
// import LayoutWrapper from "@/components/layout-wrapper";
// import { StreamProvider } from "@/components/stream-context";
// import { SessionProvider } from "next-auth/react";

// const geist = Geist({
//   subsets: ["latin"],
//   variable: "--font-sans",
// });

// export const metadata: Metadata = {
//   title: "Friday AI",
//   description: "Friday AI — your smart AI chat assistant.",
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en" className={`dark ${geist.variable}`}>
//       <body
//         className={`${geist.className} bg-background text-foreground antialiased`}
//       >
//         <SessionProvider>
//         <LayoutWrapper>
//           <StreamProvider>{children}</StreamProvider>
//         </LayoutWrapper>
//         </SessionProvider>
//       </body>
//     </html>
//   );
// }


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

const siteUrl = "https://friday-ai-zeta.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Friday AI | Intelligent AI Chat Assistant by Dipak Vaja",
    template: "%s | Friday AI",
  },

  description:
    "Meet Friday AI, an intelligent AI chat assistant built by Dipak Vaja. Research, write, code and think with AI using Gemini, Groq and OpenRouter.",

  applicationName: "Friday AI",

  keywords: [
    "Friday AI",
    "Friday AI Chat",
    "Friday AI Chatbot",
    "AI Chat Assistant",
    "AI Assistant",
    "AI Chat Application",
    "Gemini AI Chat",
    "Multi AI Chat",
    "Next.js AI Application",
    "Dipak Vaja",
  ],

  authors: [
    {
      name: "Dipak Vaja",
      url: "https://dipak-vaja-portfolio.vercel.app/",
    },
  ],

  creator: "Dipak Vaja",
  publisher: "Friday AI",

  category: "Technology",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Friday AI",
    title: "Friday AI | Your Intelligent AI Assistant",
    description:
      "Research, write, code and think in one simple chat. Discover Friday AI, built by Dipak Vaja.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Friday AI | Intelligent AI Chat Assistant",
    description:
      "Meet Friday AI – your AI-powered assistant for research, writing and coding.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",

  name: "Friday AI",

  url: siteUrl,

  description:
    "Friday AI is an AI-powered chat application for research, writing and coding.",

  applicationCategory: "ProductivityApplication",

  operatingSystem: "Web",

  author: {
    "@type": "Person",
    name: "Dipak Vaja",
    url: "https://dipak-vaja-portfolio.vercel.app/",
  },

  creator: {
    "@type": "Person",
    name: "Dipak Vaja",
    url: "https://dipak-vaja-portfolio.vercel.app/",
  },

  featureList: [
    "AI-powered conversations",
    "Multiple AI provider integration",
    "Chat history management",
    "Edit and regenerate messages",
    "AI-assisted coding and writing",
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />

        <SessionProvider>
          <LayoutWrapper>
            <StreamProvider>{children}</StreamProvider>
          </LayoutWrapper>
        </SessionProvider>
      </body>
    </html>
  );
}
