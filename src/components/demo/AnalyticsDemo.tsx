"use client";

import React, { useState } from "react";
import { DemoBadge } from "@/components/shared/DemoBadge";
import { DEMO_REPORTS, DemoRange } from "@/data/demo-reports";

export default function AnalyticsDemo() {
  const [range, setRange] = useState<DemoRange>("30d");
  const [category, setCategory] = useState<"overview" | "channels" | "agents">("overview");
  const [hoveredBar, setHoveredBar] = useState<string | null>(null);

  const report = DEMO_REPORTS[range];
  const maxVal = Math.max(...report.bars.map((b) => b.incoming));

  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white shadow-sm overflow-hidden">
      <div className="px-4 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-sm font-bold text-[#111827]">
            Understand Your Communication Performance.
          </div>
          <div className="text-xs text-[#64748B]">
            Switch sample date ranges or report views below (illustrative demonstration figures).
          </div>
        </div>
        <DemoBadge />
      </div>

      {/* Controls */}
      <div className="px-5 pt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {(
            [
              { id: "overview", label: "Message Activity" },
              { id: "channels", label: "Channel Performance" },
              { id: "agents", label: "Agent Performance" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setCategory(t.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                category === t.id
                  ? "bg-[#101D35] text-white"
                  : "bg-[#F8FAFC] border border-[#E2E8F0] text-[#64748B]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          {(["7d", "30d", "90d"] as DemoRange[]).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold border ${
                range === r
                  ? "border-[#2563EB] bg-blue-50 text-[#2563EB]"
                  : "border-[#E2E8F0] bg-white text-[#64748B]"
              }`}
            >
              Last {r}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* KPI Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            { label: "Sample Messages", value: report.totalMessages.toLocaleString() },
            { label: "Conversations", value: report.conversations.toLocaleString() },
            { label: "Resolved", value: report.resolved.toLocaleString() },
            { label: "Avg Response Time", value: report.avgResponseTime },
          ].map((k) => (
            <div
              key={k.label}
              className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                {k.label}
              </div>
              <div className="text-xl font-bold text-[#111827] mt-1">{k.value}</div>
            </div>
          ))}
        </div>

        {/* Category Content */}
        {category === "overview" && (
          <div className="rounded-xl border border-[#E2E8F0] p-5 space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#111827]">
                Incoming vs Resolved Conversations (Hover bars for details)
              </span>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#2563EB]" />
                  Incoming
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#0D9488]" />
                  Resolved
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 items-end h-44 pt-4">
              {report.bars.map((b) => {
                const inPct = Math.round((b.incoming / maxVal) * 100);
                const resPct = Math.round((b.resolved / maxVal) * 100);
                const isHover = hoveredBar === b.label;
                return (
                  <div
                    key={b.label}
                    onMouseEnter={() => setHoveredBar(b.label)}
                    onMouseLeave={() => setHoveredBar(null)}
                    className="flex flex-col items-center gap-2 h-full justify-end relative"
                  >
                    {isHover && (
                      <div className="absolute -top-2 bg-[#101D35] text-white text-[10px] px-2 py-1 rounded shadow whitespace-nowrap">
                        In: {b.incoming} · Res: {b.resolved}
                      </div>
                    )}
                    <div className="w-full flex items-end justify-center gap-1.5 h-32">
                      <div
                        className="w-5 rounded-t bg-[#2563EB] transition-all"
                        style={{ height: `${inPct}%` }}
                      />
                      <div
                        className="w-5 rounded-t bg-[#0D9488] transition-all"
                        style={{ height: `${resPct}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-[#64748B]">{b.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {category === "channels" && (
          <div className="rounded-xl border border-[#E2E8F0] divide-y divide-[#E2E8F0]">
            {report.channels.map((ch) => (
              <div key={ch.name} className="px-4 py-3 flex items-center justify-between gap-4 text-xs">
                <span className="font-semibold text-[#111827] w-44">{ch.name}</span>
                <div className="flex-1 h-2.5 rounded-full bg-[#F8FAFC] overflow-hidden border border-[#E2E8F0]">
                  <div
                    className="h-full bg-[#2563EB]"
                    style={{ width: `${ch.share}%` }}
                  />
                </div>
                <span className="font-bold text-[#111827] w-24 text-right">
                  {ch.conversations} ({ch.share}%)
                </span>
              </div>
            ))}
          </div>
        )}

        {category === "agents" && (
          <div className="rounded-xl border border-[#E2E8F0] divide-y divide-[#E2E8F0]">
            {report.agents.map((ag) => (
              <div key={ag.name} className="px-4 py-3 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-[#111827]">{ag.name}</div>
                  <div className="text-[11px] text-[#64748B]">{ag.role}</div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="text-right">
                    <div className="text-[10px] text-[#64748B]">Resolved</div>
                    <div className="font-bold text-[#111827]">{ag.resolved}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-[#64748B]">Avg Response</div>
                    <div className="font-bold text-[#0D9488]">{ag.avgResponse}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
