import React from "react";
import { MessageCircle, Send, Check } from "lucide-react";

export function WebsiteChatSection() {
  return (
    <section id="website-chat" className="bg-white py-20 border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
            Website Live Chat
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
            Turn Your Website Into a Customer Conversation Channel.
          </h2>
          <p className="text-base text-[#64748B]">
            Customize your website chat widget branding, welcome and offline messages, and pre-chat
            visitor fields — and handle every visitor chat directly in the Noxira Unified Inbox.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Visual 1: Website Chat Widget Preview */}
          <div className="lg:col-span-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 flex flex-col justify-between">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-4">
              1. Website Chat Widget Preview
            </div>

            <div className="rounded-xl bg-white border border-[#E2E8F0] shadow-sm overflow-hidden max-w-sm mx-auto w-full">
              <div className="bg-[#101D35] text-white px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-[#2563EB] flex items-center justify-center">
                    <MessageCircle className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-xs font-bold">Noxira Support</div>
                    <div className="text-[10px] text-teal-300">Typically replies promptly</div>
                  </div>
                </div>
              </div>

              <div className="p-4 space-y-3 text-xs">
                <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-2.5 text-[#111827]">
                  Welcome! Share your name and question to start chatting with our team.
                </div>
                <div className="space-y-2">
                  <div className="rounded-md border border-[#E2E8F0] px-2.5 py-1.5 text-[11px] text-[#64748B]">
                    Name: Vikram Mehta
                  </div>
                  <div className="rounded-md border border-[#E2E8F0] px-2.5 py-1.5 text-[11px] text-[#64748B]">
                    Email: vikram@company.com
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Visual 2: Agent Replying in Unified Inbox + Capabilities */}
          <div className="lg:col-span-7 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 flex flex-col justify-between space-y-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              2. Agent Replying From Unified Inbox
            </div>

            <div className="rounded-xl bg-white border border-[#E2E8F0] p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
                <div>
                  <div className="text-sm font-bold text-[#111827]">Vikram Mehta</div>
                  <div className="text-xs text-[#64748B]">Website Live Chat · Domain Verified</div>
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                  Assigned: Sales Team
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="max-w-[80%] rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-2 text-[#111827]">
                  Hi, can we embed this widget on our customer portal?
                </div>
                <div className="ml-auto max-w-[80%] rounded-lg bg-[#2563EB] text-white px-3 py-2 flex items-center justify-between gap-2">
                  <span>Yes! Just paste the widget script and verify your domain in Noxira.</span>
                  <Send className="w-3.5 h-3.5 shrink-0 opacity-80" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#111827]">
              {[
                "Branding & appearance customization",
                "Welcome & offline messages",
                "Pre-chat visitor fields",
                "Domain-verified script installation",
              ].map((feat) => (
                <div key={feat} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#0D9488] shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
