import type { Metadata } from "next";
import { ContactPageClient } from "@/components/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact the Noxira team for workspace onboarding, multi-channel setup, or Enterprise plans.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
