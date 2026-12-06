export interface DemoPlan {
  id: string;
  name: string;
  monthlyPriceINR: number;
  annualPriceINR: number;
  description: string;
  limits: {
    seats: number;
    channels: number;
    contacts: number;
    broadcastsPerMonth: number;
    automations: number;
  };
  features: string[];
}

export const DEMO_PLANS: DemoPlan[] = [
  {
    id: "starter",
    name: "Starter",
    monthlyPriceINR: 1499,
    annualPriceINR: 14990,
    description: "For small businesses consolidating WhatsApp & social inquiries.",
    limits: {
      seats: 3,
      channels: 3,
      contacts: 2500,
      broadcastsPerMonth: 2000,
      automations: 3,
    },
    features: [
      "Unified Inbox (WhatsApp, FB, IG, Telegram)",
      "Website Live Chat Widget",
      "Basic Analytics & Saved Replies",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    monthlyPriceINR: 3999,
    annualPriceINR: 39990,
    description: "For growing teams managing multiple social accounts and campaigns.",
    limits: {
      seats: 10,
      channels: 10,
      contacts: 15000,
      broadcastsPerMonth: 15000,
      automations: 15,
    },
    features: [
      "Multi-Team Channel Access & Routing",
      "Broadcast Campaigns & Contact Groups",
      "Team & Channel Performance Reports",
    ],
  },
  {
    id: "enterprise",
    name: "Scale",
    monthlyPriceINR: 8999,
    annualPriceINR: 89990,
    description: "For high-volume support & agencies managing multi-brand channels.",
    limits: {
      seats: 30,
      channels: 25,
      contacts: 100000,
      broadcastsPerMonth: 75000,
      automations: 50,
    },
    features: [
      "Role-Based Owner, Manager & Agent Workspaces",
      "Priority Campaign Queueing",
      "Dedicated Add-on & Seat Expansion",
    ],
  },
];

export const DEMO_CURRENT_USAGE = {
  seatsUsed: 5,
  channelsUsed: 5,
  contactsUsed: 4820,
  broadcastsUsed: 3450,
  automationsUsed: 6,
  walletBalanceINR: 25000,
  recentWalletTxns: [
    { id: "tx-1", label: "Wallet Top-up (UPI)", amount: "+₹10,000", date: "Today, 09:40 AM", type: "credit" },
    { id: "tx-2", label: "WhatsApp Utility Conversations (Batch)", amount: "-₹420", date: "Yesterday", type: "debit" },
    { id: "tx-3", label: "Broadcast Delivery Charges", amount: "-₹1,280", date: "3 days ago", type: "debit" },
  ],
};
