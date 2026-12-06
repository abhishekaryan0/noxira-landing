import React from "react";
import { Building2, Users, Headphones, Check } from "lucide-react";

const ROLES = [
  {
    title: "Business Owner",
    subtitle: "Full organization oversight and configuration",
    icon: Building2,
    accent: "bg-[#101D35] text-white",
    items: [
      "Organization overview",
      "Connected channels",
      "Team management",
      "Campaign management",
      "Reports and analytics",
      "Platform configuration",
    ],
  },
  {
    title: "Manager",
    subtitle: "Focused on team coordination and queues",
    icon: Users,
    accent: "bg-[#2563EB] text-white",
    items: [
      "Team workload",
      "Team conversations",
      "Agent coordination",
      "Team performance",
      "Permitted channel access management",
    ],
  },
  {
    title: "Agent",
    subtitle: "Distraction-free customer reply workspace",
    icon: Headphones,
    accent: "bg-[#0D9488] text-white",
    items: [
      "Assigned conversations",
      "Customer information",
      "Reply management",
      "Personal performance",
      "Availability management",
    ],
  },
];

export function RoleWorkspacesSection() {
  return (
    <section id="roles" className="bg-white py-20 border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Role-Based Workspaces
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
            One Platform. The Right Workspace for Every Role.
          </h2>
          <p className="text-base text-[#64748B]">
            Every team member gets a dedicated interface scoped to their role and permissions —
            keeping administration separate from day-to-day agent queues.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ROLES.map((role) => {
            const Icon = role.icon;
            return (
              <div
                key={role.title}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${role.accent}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#111827]">{role.title}</h3>
                  <p className="text-sm text-[#64748B] mt-1">{role.subtitle}</p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#E2E8F0] pt-4">
                    {role.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-[#111827]">
                        <Check className="w-4 h-4 text-[#0D9488] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
