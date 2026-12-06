import React from "react";
import { SectionBackdrop } from "./SectionBackdrop";
import { MessageSquare, GitBranch, Zap, Users, ArrowRight } from "lucide-react";

const WORKFLOW_NODES = [
  {
    step: "Trigger",
    title: "Incoming Message",
    detail: "Customer messages WhatsApp Sales",
    icon: MessageSquare,
    accent: "bg-blue-50 text-[#2563EB] border-blue-200",
  },
  {
    step: "Condition",
    title: "Channel & Account Match",
    detail: "Identify connected account & status",
    icon: GitBranch,
    accent: "bg-slate-100 text-[#111827] border-[#E2E8F0]",
  },
  {
    step: "Action",
    title: "Apply Routing Rule",
    detail: "Round Robin or Balanced workload",
    icon: Zap,
    accent: "bg-teal-50 text-[#0D9488] border-teal-200",
  },
  {
    step: "Outcome",
    title: "Assigned Team",
    detail: "Routed to Sales Team queue",
    icon: Users,
    accent: "bg-[#101D35] text-white border-[#101D35]",
  },
];

export function AutomationSection() {
  return (
    <section
      id="automation"
      className="relative overflow-hidden bg-white py-20 border-b border-[#E2E8F0]"
    >
      <SectionBackdrop variant="light" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
            Workflows & Routing
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
            Reduce Repetitive Work. Improve Response Workflows.
          </h2>
          <p className="text-base text-[#64748B]">
            Route incoming conversations automatically using channel defaults, team assignment rules,
            and saved replies so inquiries reach the right team without manual triage.
          </p>
        </div>

        {/* Clean Node-Based Workflow Visual */}
        <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
            {WORKFLOW_NODES.map((node, index) => {
              const Icon = node.icon;
              return (
                <div key={node.title} className="flex items-center gap-3">
                  <div className="flex-1 rounded-xl bg-white border border-[#E2E8F0] p-4 shadow-sm">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                        {node.step}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-lg border flex items-center justify-center ${node.accent}`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                    </div>
                    <div className="text-sm font-bold text-[#111827]">{node.title}</div>
                    <div className="text-xs text-[#64748B] mt-1">{node.detail}</div>
                  </div>
                  {index < WORKFLOW_NODES.length - 1 && (
                    <ArrowRight className="hidden md:block w-5 h-5 text-[#64748B] shrink-0" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
