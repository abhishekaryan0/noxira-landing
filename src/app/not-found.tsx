import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";

export default function NotFoundPage() {
  return (
    <SiteLayout>
      <section className="py-24 px-4 text-center max-w-xl mx-auto space-y-5">
        <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB]">
          404 — Page Not Found
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#111827] dark:text-white">
          We couldn&apos;t find that page.
        </h1>
        <p className="text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
          The page you requested may have moved. Explore our product modules, supported channels,
          or return to the Noxira homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/product"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-sm font-semibold text-[#111827] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <span>Explore Product</span>
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
