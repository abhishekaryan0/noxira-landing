export type DemoRange = "7d" | "30d" | "90d";

export interface DemoReportSnapshot {
  totalMessages: number;
  conversations: number;
  resolved: number;
  avgResponseTime: string;
  bars: Array<{ label: string; incoming: number; resolved: number }>;
  channels: Array<{ name: string; conversations: number; share: number }>;
  agents: Array<{ name: string; role: string; resolved: number; avgResponse: string }>;
}

export const DEMO_REPORTS: Record<DemoRange, DemoReportSnapshot> = {
  "7d": {
    totalMessages: 1420,
    conversations: 312,
    resolved: 274,
    avgResponseTime: "4m 12s",
    bars: [
      { label: "Mon", incoming: 54, resolved: 48 },
      { label: "Tue", incoming: 68, resolved: 61 },
      { label: "Wed", incoming: 62, resolved: 55 },
      { label: "Thu", incoming: 74, resolved: 66 },
      { label: "Fri", incoming: 54, resolved: 44 },
    ],
    channels: [
      { name: "WhatsApp Business", conversations: 148, share: 47 },
      { name: "Instagram Direct", conversations: 88, share: 28 },
      { name: "Facebook Messenger", conversations: 52, share: 17 },
      { name: "Website Live Chat", conversations: 24, share: 8 },
    ],
    agents: [
      { name: "Priya Nair", role: "Support Agent", resolved: 96, avgResponse: "3m 40s" },
      { name: "Neha Singh", role: "Sales Agent", resolved: 82, avgResponse: "4m 05s" },
      { name: "Aarav Mehta", role: "Support Agent", resolved: 64, avgResponse: "4m 48s" },
    ],
  },
  "30d": {
    totalMessages: 5840,
    conversations: 1290,
    resolved: 1148,
    avgResponseTime: "4m 35s",
    bars: [
      { label: "Wk 1", incoming: 280, resolved: 250 },
      { label: "Wk 2", incoming: 340, resolved: 302 },
      { label: "Wk 3", incoming: 325, resolved: 291 },
      { label: "Wk 4", incoming: 345, resolved: 305 },
    ],
    channels: [
      { name: "WhatsApp Business", conversations: 610, share: 47 },
      { name: "Instagram Direct", conversations: 355, share: 28 },
      { name: "Facebook Messenger", conversations: 215, share: 17 },
      { name: "Website Live Chat", conversations: 110, share: 8 },
    ],
    agents: [
      { name: "Priya Nair", role: "Support Agent", resolved: 402, avgResponse: "3m 52s" },
      { name: "Neha Singh", role: "Sales Agent", resolved: 348, avgResponse: "4m 18s" },
      { name: "Aarav Mehta", role: "Support Agent", resolved: 298, avgResponse: "5m 02s" },
    ],
  },
  "90d": {
    totalMessages: 16920,
    conversations: 3740,
    resolved: 3390,
    avgResponseTime: "4m 48s",
    bars: [
      { label: "Month 1", incoming: 1120, resolved: 1015 },
      { label: "Month 2", incoming: 1280, resolved: 1160 },
      { label: "Month 3", incoming: 1340, resolved: 1215 },
    ],
    channels: [
      { name: "WhatsApp Business", conversations: 1760, share: 47 },
      { name: "Instagram Direct", conversations: 1045, share: 28 },
      { name: "Facebook Messenger", conversations: 620, share: 17 },
      { name: "Website Live Chat", conversations: 315, share: 8 },
    ],
    agents: [
      { name: "Priya Nair", role: "Support Agent", resolved: 1180, avgResponse: "4m 02s" },
      { name: "Neha Singh", role: "Sales Agent", resolved: 1020, avgResponse: "4m 28s" },
      { name: "Aarav Mehta", role: "Support Agent", resolved: 890, avgResponse: "5m 10s" },
    ],
  },
};
