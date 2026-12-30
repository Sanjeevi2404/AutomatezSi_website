import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://automatez.si";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Home | AutomatezSI",
  description:
    "Official WhatsApp Cloud API CRM for Sales & Support teams — shared Inbox, automated Flows, AI replies, broadcasts, and deal tracking.",
  keywords: [
    "AutomatezSI",
    "WhatsApp CRM",
    "Workflow Automation",
    "AI Agent",
    "Customer Engagement Platform",
    "Business WhatsApp Management",
  ],
  openGraph: {
    title: "AutomatezSI — Connect Smarter. Automate Effortlessly. Engage Intelligently.",
    description:
      "A unified, AI-powered customer engagement platform bringing WhatsApp CRM, Workflow Automation, and AI Agent together.",
    url: siteUrl,
    siteName: "AutomatezSI",
    type: "website",
    locale: "en_US",
    images: ["/images/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "AutomatezSI — Multi-Number WhatsApp CRM & Automation",
    description:
      "Simplify customer conversations, intelligent workflows, and AI-powered assistance in one connected CRM.",
    images: ["/images/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "AutomatezSI",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: siteUrl,
    description:
      "Unified AI-powered customer engagement CRM combining WhatsApp CRM, Workflow Automation, and AI Agent.",
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/OnlineOnly",
      url: siteUrl,
    },
  };

  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} dark`}>
      <body className="font-sans antialiased selection:bg-[#8B5CF6]/30 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
