import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/constants";
import { JsonLd } from "@/components/JsonLd";
import { buildOrganizationSchema, buildWebSiteSchema } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "Noxira – Powering Business Communication",
    template: "%s | Noxira",
  },
  description:
    "Manage WhatsApp, social media and customer conversations in one connected workspace with Noxira. Organize teams, streamline communication and understand customer engagement.",
  applicationName: "Noxira",
  keywords: [
    "Noxira",
    "omnichannel customer communication",
    "unified inbox",
    "WhatsApp Business messaging",
    "social messaging platform",
    "team collaboration",
    "website live chat",
  ],
  icons: {
    icon: [
      { url: "/brand/favicon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/brand/noxira-icon.png", sizes: "192x192", type: "image/png" }],
  },
  openGraph: {
    title: "Noxira – Powering Business Communication",
    description:
      "Manage WhatsApp, social media and customer conversations in one connected workspace with Noxira.",
    url: SITE_CONFIG.siteUrl,
    siteName: "Noxira",
    type: "website",
    images: [
      {
        url: "/brand/noxira-logo.png",
        width: 887,
        height: 177,
        alt: "Noxira – Powering Business Communication",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Noxira – Powering Business Communication",
    description:
      "Every Customer Conversation. One Connected Workspace.",
    images: ["/brand/noxira-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GSC_VERIFICATION ||
      "6-uvX05NgvuvX6fFcn6mNX-XVXjTsw-dHnOU99dpPVs",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased bg-[#F8FAFC] text-[#111827] selection:bg-blue-600 selection:text-white">
        <JsonLd data={[buildOrganizationSchema(), buildWebSiteSchema()]} />
        {children}
      </body>
    </html>
  );
}
