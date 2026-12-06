import type { Metadata } from "next";
import { AboutPageClient } from "@/components/AboutPageClient";

export const metadata: Metadata = {
  title: "About Noxira",
  description:
    "Learn how Noxira unifies WhatsApp Business, Facebook Messenger, Instagram, Telegram, and Website Live Chat into one multi-tenant workspace.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
