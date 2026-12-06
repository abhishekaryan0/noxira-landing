"use client";

import React, { useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { DemoBadge } from "@/components/shared/DemoBadge";

interface SimMsg {
  id: string;
  sender: "visitor" | "agent";
  text: string;
  time: string;
}

export default function WebsiteChatDemo() {
  const [widgetOpen, setWidgetOpen] = useState(true);
  const [visitorName, setVisitorName] = useState("Vikram Mehta");
  const [visitorEmail, setVisitorEmail] = useState("vikram@company.com");
  const [visitorDraft, setVisitorDraft] = useState("");
  const [agentDraft, setAgentDraft] = useState("");
  const [messages, setMessages] = useState<SimMsg[]>([
    {
      id: "wc-1",
      sender: "visitor",
      text: "Hi! Can we embed this chat widget on our customer portal?",
      time: "10:20 AM",
    },
    {
      id: "wc-2",
      sender: "agent",
      text: "Yes! Paste the Noxira widget snippet and verify your domain in Website Chat Widgets.",
      time: "10:21 AM",
    },
  ]);

  const sendVisitorMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const text = visitorDraft.trim();
    if (!text) return;
    setMessages((prev) => [
      ...prev,
      { id: `wc-${Date.now()}`, sender: "visitor", text, time: "Just now" },
    ]);
    setVisitorDraft("");
  };

  const sendAgentReply = (e: React.FormEvent) => {
    e.preventDefault();
    const text = agentDraft.trim();
    if (!text) return;
    setMessages((prev) => [
      ...prev,
      { id: `wc-${Date.now()}`, sender: "agent", text, time: "Just now" },
    ]);
    setAgentDraft("");
  };

  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white shadow-sm overflow-hidden">
      <div className="px-4 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-sm font-bold text-[#111827]">
            Bring Customer Conversations Directly to Your Website.
          </div>
          <div className="text-xs text-[#64748B]">
            Send a message from the Website Widget on the left and reply from the Noxira Agent
            Inbox on the right.
          </div>
        </div>
        <DemoBadge />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 p-5 gap-6">
        {/* Left: Embedded Website Page + Chat Widget */}
        <div className="lg:col-span-6 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 flex flex-col justify-between min-h-[380px]">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5 text-xs">
            <span className="font-semibold text-[#111827]">Example Company Website</span>
            <button
              type="button"
              onClick={() => setWidgetOpen((v) => !v)}
              className="px-2.5 py-1 rounded-md bg-white border border-[#E2E8F0] text-[11px] font-semibold text-[#111827]"
            >
              {widgetOpen ? "Close Widget" : "Open Widget"}
            </button>
          </div>

          {widgetOpen ? (
            <div className="mt-4 rounded-xl bg-white border border-[#E2E8F0] shadow-md overflow-hidden max-w-sm mx-auto w-full">
              <div className="bg-[#101D35] text-white px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-[#2563EB] flex items-center justify-center">
                    <MessageCircle className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-xs font-bold">Noxira Live Chat</div>
                    <div className="text-[10px] text-teal-300">Welcome! Ask us anything.</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setWidgetOpen(false)}
                  aria-label="Minimize chat widget"
                  className="text-slate-300 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-3 space-y-2 border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <div className="grid grid-cols-2 gap-2">
                  <input
                    aria-label="Visitor name"
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    placeholder="Your name"
                    className="rounded border border-[#E2E8F0] bg-white px-2 py-1 text-[11px] text-[#111827]"
                  />
                  <input
                    aria-label="Visitor email"
                    value={visitorEmail}
                    onChange={(e) => setVisitorEmail(e.target.value)}
                    placeholder="Email"
                    className="rounded border border-[#E2E8F0] bg-white px-2 py-1 text-[11px] text-[#111827]"
                  />
                </div>
              </div>

              <div className="p-3 space-y-2 max-h-44 overflow-y-auto text-xs">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`rounded-lg px-2.5 py-1.5 max-w-[85%] ${
                      m.sender === "visitor"
                        ? "ml-auto bg-[#2563EB] text-white"
                        : "bg-[#F8FAFC] border border-[#E2E8F0] text-[#111827]"
                    }`}
                  >
                    {m.text}
                  </div>
                ))}
              </div>

              <form
                onSubmit={sendVisitorMessage}
                className="p-2.5 border-t border-[#E2E8F0] flex items-center gap-1.5"
              >
                <input
                  value={visitorDraft}
                  onChange={(e) => setVisitorDraft(e.target.value)}
                  placeholder="Type visitor message..."
                  className="flex-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-xs text-[#111827]"
                />
                <button
                  type="submit"
                  aria-label="Send visitor message"
                  className="p-2 rounded-lg bg-[#2563EB] text-white"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center py-10">
              <button
                type="button"
                onClick={() => setWidgetOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#101D35] text-white text-xs font-semibold shadow"
              >
                <MessageCircle className="w-4 h-4" />
                Open Website Chat Widget
              </button>
            </div>
          )}
        </div>

        {/* Right: Synchronized Noxira Agent Inbox */}
        <div className="lg:col-span-6 rounded-xl border border-[#E2E8F0] bg-white p-4 flex flex-col justify-between min-h-[380px]">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
              <div>
                <div className="text-sm font-bold text-[#111827]">
                  {visitorName || "Website Visitor"}
                </div>
                <div className="text-[11px] text-[#64748B]">
                  Website Live Chat · {visitorEmail || "visitor@example.com"}
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                Open
              </span>
            </div>

            <div className="space-y-2 max-h-56 overflow-y-auto text-xs">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`rounded-lg px-3 py-2 max-w-[85%] ${
                    m.sender === "agent"
                      ? "ml-auto bg-[#2563EB] text-white"
                      : "bg-[#F8FAFC] border border-[#E2E8F0] text-[#111827]"
                  }`}
                >
                  <div>{m.text}</div>
                  <div
                    className={`text-[10px] mt-0.5 ${
                      m.sender === "agent" ? "text-blue-100" : "text-[#64748B]"
                    }`}
                  >
                    {m.sender === "agent" ? "Agent" : visitorName || "Visitor"} · {m.time}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={sendAgentReply}
            className="mt-3 pt-3 border-t border-[#E2E8F0] flex items-center gap-2"
          >
            <input
              value={agentDraft}
              onChange={(e) => setAgentDraft(e.target.value)}
              placeholder="Reply from Noxira Agent Inbox..."
              className="flex-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#111827]"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#101D35] text-white text-xs font-semibold"
            >
              <Send className="w-3.5 h-3.5" />
              Reply
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
