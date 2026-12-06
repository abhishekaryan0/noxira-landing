import type { Metadata } from "next";
import { PricingClient } from "@/components/PricingClient";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Explore Noxira SaaS plans (Starter, Growth, Professional, Business, and Enterprise), included allowances, and modular add-ons.",
};

export default function PricingPage() {
  return <PricingClient />;
}
