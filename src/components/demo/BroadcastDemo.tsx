"use client";

import React, { useState } from "react";
import { CheckCircle2, ArrowRight, ArrowLeft, Eye } from "lucide-react";
import { DemoBadge } from "@/components/shared/DemoBadge";
import { DEMO_AUDIENCES, DEMO_CAMPAIGNS } from "@/data/demo-campaigns";

export default function BroadcastDemo() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [campaignName, setCampaignName] = useState("Spring Order Dispatch Update");
  const [messageType, setMessageType] = useState("Approved Template");
  const [channel, setChannel] = useState("WhatsApp Business");
  const [audienceId, setAudienceId] = useState(DEMO_AUDIENCES[0].id);
  const [messageText, setMessageText] = useState(
    "Hello {{name}}, your order has been packed and is ready for dispatch. Reply here if you need assistance.",
  );
  const [previewShown, setPreviewShown] = useState(false);

  const selectedAudience =
    DEMO_AUDIENCES.find((a) => a.id === audienceId) || DEMO_AUDIENCES[0];

  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white shadow-sm overflow-hidden">
      <div className="px-4 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-sm font-bold text-[#111827]">
            Create and Manage Customer Campaigns.
          </div>
          <div className="text-xs text-[#64748B]">
            Walk through the 4-step campaign workflow or review existing sample campaigns.
          </div>
        </div>
        <DemoBadge />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Interactive 4-Step Campaign Wizard */}
        <div className="lg:col-span-7 p-5 border-b lg:border-b-0 lg:border-r border-[#E2E8F0] space-y-5">
          {/* Stepper */}
          <div className="grid grid-cols-4 gap-2">
            {[
              { n: 1, label: "Details" },
              { n: 2, label: "Audience" },
              { n: 3, label: "Message" },
              { n: 4, label: "Review" },
            ].map((s) => (
              <button
                key={s.n}
                type="button"
                onClick={() => {
                  setStep(s.n as 1 | 2 | 3 | 4);
                  setPreviewShown(false);
                }}
                className={`rounded-lg px-2.5 py-2 text-left border text-xs transition-colors ${
                  step === s.n
                    ? "bg-[#101D35] text-white border-[#101D35]"
                    : "bg-[#F8FAFC] text-[#64748B] border-[#E2E8F0] hover:text-[#111827]"
                }`}
              >
                <div className="text-[10px] font-semibold opacity-80">Step {s.n}</div>
                <div className="font-bold truncate">{s.label}</div>
              </button>
            ))}
          </div>

          {/* Step 1: Details */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#111827] mb-1">
                  Campaign Name
                </label>
                <input
                  value={campaignName}
                  onChange={(e) => setCampaignName(e.target.value)}
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#111827]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#111827] mb-1">
                    Message Type
                  </label>
                  <select
                    value={messageType}
                    onChange={(e) => setMessageType(e.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#111827] bg-white"
                  >
                    <option>Approved Template</option>
                    <option>Service Update</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#111827] mb-1">
                    Channel
                  </label>
                  <select
                    value={channel}
                    onChange={(e) => setChannel(e.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#111827] bg-white"
                  >
                    <option>WhatsApp Business</option>
                    <option>SMS</option>
                    <option>Facebook Messenger</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Audience */}
          {step === 2 && (
            <div className="space-y-3">
              <div className="text-xs font-semibold text-[#111827]">
                Select Sample Audience Segment
              </div>
              {DEMO_AUDIENCES.map((aud) => (
                <button
                  key={aud.id}
                  type="button"
                  onClick={() => setAudienceId(aud.id)}
                  className={`w-full text-left rounded-lg border p-3 flex items-center justify-between transition-colors ${
                    audienceId === aud.id
                      ? "border-[#2563EB] bg-blue-50/50"
                      : "border-[#E2E8F0] bg-[#F8FAFC]"
                  }`}
                >
                  <div>
                    <div className="text-sm font-semibold text-[#111827]">{aud.name}</div>
                    <div className="text-xs text-[#64748B]">{aud.filter}</div>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white border border-[#E2E8F0] text-[#111827]">
                    {aud.count} contacts
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Step 3: Message */}
          {step === 3 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-[#111827]">
                  Template Message Composer
                </label>
                <span className="text-[11px] text-[#64748B]">{messageText.length} / 500 chars</span>
              </div>
              <textarea
                rows={4}
                maxLength={500}
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] p-3 text-xs text-[#111827]"
              />
              <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3 text-xs">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-1">
                  Sample Recipient Preview
                </div>
                <div className="text-[#111827]">
                  {messageText.replace("{{name}}", "Ananya")}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <div className="space-y-4">
              <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Campaign:</span>
                  <span className="font-semibold text-[#111827]">{campaignName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Channel / Type:</span>
                  <span className="font-semibold text-[#111827]">
                    {channel} · {messageType}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Audience:</span>
                  <span className="font-semibold text-[#111827]">
                    {selectedAudience.name} ({selectedAudience.count} sample contacts)
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPreviewShown(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-semibold"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Preview Campaign</span>
              </button>

              {previewShown && (
                <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-800 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    Demo preview ready for {selectedAudience.count} contacts. No real messages are
                    sent from the public demo.
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Step Controls */}
          <div className="flex items-center justify-between pt-2 border-t border-[#E2E8F0]">
            <button
              type="button"
              disabled={step === 1}
              onClick={() => setStep((s) => Math.max(1, s - 1) as 1 | 2 | 3 | 4)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E2E8F0] text-xs font-semibold text-[#111827] disabled:opacity-40"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back
            </button>
            {step < 4 && (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(4, s + 1) as 1 | 2 | 3 | 4)}
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#101D35] text-white text-xs font-semibold"
              >
                Next Step
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Right: Campaign List */}
        <div className="lg:col-span-5 bg-[#F8FAFC] p-5 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
            Sample Campaign List
          </div>
          <div className="space-y-2.5">
            {DEMO_CAMPAIGNS.map((c) => (
              <div
                key={c.id}
                className="rounded-lg bg-white border border-[#E2E8F0] p-3.5 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#111827]">{c.name}</span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-[#2563EB] border border-blue-200">
                    {c.status}
                  </span>
                </div>
                <div className="text-[11px] text-[#64748B]">
                  {c.channel} · {c.audience} ({c.audienceCount} contacts)
                </div>
                <div className="text-[10px] text-[#64748B]">
                  Created: {c.createdAt}
                  {c.scheduledFor ? ` · Scheduled: ${c.scheduledFor}` : ""}
                </div>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-[#64748B]">
            Outbound messaging is subject to applicable channel and provider policies.
          </p>
        </div>
      </div>
    </div>
  );
}
