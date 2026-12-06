import React from "react";
import { SectionBackdrop } from "./SectionBackdrop";
import { Layers, Users, UserSquare2, BarChart2 } from "lucide-react";

const BENEFITS = [
  {
    icon: Layers,
    title: "One Connected Workspace",
    desc: "Bring supported communication channels into one organized environment.",
  },
  {
    icon: Users,
    title: "Better Team Collaboration",
    desc: "Help teams manage conversations with clear responsibilities.",
  },
  {
    icon: UserSquare2,
    title: "Organized Customer Management",
    desc: "Keep customer details and conversation history accessible.",
  },
  {
    icon: BarChart2,
    title: "Clear Performance Visibility",
    desc: "Understand communication activity and team performance.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Connect Channels",
    desc: "Link WhatsApp Business, Facebook Messenger, Instagram, Telegram, and website live chat.",
  },
  {
    step: "02",
    title: "Manage Conversations",
    desc: "Handle every customer inquiry from one Unified Inbox with tags, notes, and saved replies.",
  },
  {
    step: "03",
    title: "Collaborate with Teams",
    desc: "Assign channels to teams, configure routing rules, and manage role-based agent access.",
  },
  {
    step: "04",
    title: "Run Campaigns",
    desc: "Segment contacts into groups and send targeted broadcasts across supported channels.",
  },
  {
    step: "05",
    title: "Track Results",
    desc: "Monitor response metrics, channel performance, and campaign delivery in Reports.",
  },
];

export function BenefitsAndWorkflowSection() {
  return (
    <>
      {/* Business Benefits */}
      <section className="bg-white dark:bg-slate-900 py-12 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl mx-auto text-center space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
              Why Noxira
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
              Built to Make Business Communication Simpler.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BENEFITS.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 space-y-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-white border border-[#E2E8F0] text-[#2563EB] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#111827]">{b.title}</h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How Noxira Works */}
      <section
        id="how-it-works"
        className="relative overflow-hidden bg-[#F8FAFC] dark:bg-slate-950 py-12 border-b border-[#E2E8F0] dark:border-slate-800"
      >
        <SectionBackdrop variant="light" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl mx-auto text-center space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              How Noxira Works
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
              From Channel Setup to Measurable Results in Five Steps.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {STEPS.map((s) => (
              <div
                key={s.step}
                className="rounded-xl bg-white border border-[#E2E8F0] p-6 space-y-2.5"
              >
                <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-md bg-blue-50 text-[#2563EB]">
                  Step {s.step}
                </span>
                <h3 className="text-base font-bold text-[#111827]">{s.title}</h3>
                <p className="text-sm text-[#64748B] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
