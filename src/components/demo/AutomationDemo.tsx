"use client";

import React, { useState } from "react";
import { MessageSquare, GitBranch, Users, Zap, ArrowDown } from "lucide-react";
import { DemoBadge } from "@/components/shared/DemoBadge";

export default function AutomationDemo() {
  const [enabled, setEnabled] = useState(true);
  const [trigger, setTrigger] = useState("Incoming Message (WhatsApp)");
  const [condition, setCondition] = useState("Contains order or delivery keyword");
  const [action, setAction] = useState("Assign to Customer Support");
  const [followUp, setFollowUp] = useState("Send Approved Response");

  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white shadow-sm overflow-hidden">
      <div className="px-4 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-sm font-bold text-[#111827]">
            Make Repetitive Communication Workflows Simpler.
          </div>
          <div className="text-xs text-[#64748B]">
            Configure trigger, condition, and routing actions in this frontend-only workflow demo.
          </div>
        </div>
        <DemoBadge />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 p-5 gap-6 items-start">
        {/* Left: Controls */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5">
            <div>
              <div className="text-xs font-bold text-[#111827]">Simulated Workflow Status</div>
              <div className="text-[11px] text-[#64748B]">
                {enabled ? "Active in demo preview" : "Paused in demo preview"}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setEnabled((v) => !v)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                enabled
                  ? "bg-[#0D9488] text-white"
                  : "bg-slate-200 text-[#64748B]"
              }`}
            >
              {enabled ? "Enabled" : "Disabled"}
            </button>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold text-[#111827] mb-1">1. Trigger</label>
              <select
                value={trigger}
                onChange={(e) => setTrigger(e.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 bg-white text-[#111827]"
              >
                <option>Incoming Message (WhatsApp)</option>
                <option>Incoming Message (Instagram)</option>
                <option>New Website Chat Session</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-[#111827] mb-1">2. Condition</label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 bg-white text-[#111827]"
              >
                <option>Contains order or delivery keyword</option>
                <option>Outside business hours</option>
                <option>Matched connected account default</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-[#111827] mb-1">3. Team Routing</label>
              <select
                value={action}
                onChange={(e) => setAction(e.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 bg-white text-[#111827]"
              >
                <option>Assign to Customer Support</option>
                <option>Assign to Sales Team</option>
                <option>Route via Balanced Workload</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-[#111827] mb-1">4. Follow-up Action</label>
              <select
                value={followUp}
                onChange={(e) => setFollowUp(e.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 bg-white text-[#111827]"
              >
                <option>Send Approved Response</option>
                <option>Apply Priority Tag</option>
                <option>Notify Team Manager</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right: Connected Flow Visual */}
        <div
          className={`lg:col-span-7 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 flex flex-col items-center space-y-2 transition-opacity ${
            enabled ? "opacity-100" : "opacity-55"
          }`}
        >
          {[
            { icon: MessageSquare, label: "Trigger", value: trigger, color: "bg-blue-50 text-[#2563EB]" },
            { icon: GitBranch, label: "Condition", value: condition, color: "bg-slate-100 text-[#111827]" },
            { icon: Users, label: "Routing Action", value: action, color: "bg-teal-50 text-[#0D9488]" },
            { icon: Zap, label: "Response Action", value: followUp, color: "bg-[#101D35] text-white" },
          ].map((node, idx, arr) => {
            const Icon = node.icon;
            return (
              <React.Fragment key={node.label}>
                <div className="w-full max-w-md rounded-xl bg-white border border-[#E2E8F0] px-4 py-3 flex items-center gap-3 shadow-sm">
                  <span className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${node.color}`}>
                    <Icon className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                      {node.label}
                    </div>
                    <div className="text-xs font-bold text-[#111827]">{node.value}</div>
                  </div>
                </div>
                {idx < arr.length - 1 && <ArrowDown className="w-4 h-4 text-[#64748B]" />}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}
