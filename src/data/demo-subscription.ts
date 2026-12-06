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
    monthlyPriceINR: 999,
    annualPriceINR: 9990,
    description: "Essential omnichannel inbox and messaging for small teams getting started.",
    limits: {
      seats: 2,
      channels: 5,
      contacts: 500,
      broadcastsPerMonth: 500,
      automations: 2,
    },
    features: [
      "Unified Inbox (WhatsApp, FB, IG, Telegram)",
      "Website Live Chat Widget",
      "Basic Analytics & Team Assignment",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    monthlyPriceINR: 4999,
    annualPriceINR: 49990,
    description: "Advanced routing, analytics, API access, and AI capabilities for established brands.",
    limits: {
      seats: 10,
      channels: 23,
      contacts: 10000,
      broadcastsPerMonth: 10000,
      automations: 20,
    },
    features: [
      "Advanced Analytics & Priority Support",
      "API Access & AI Assistant (2,500 credits/mo)",
      "Multi-Channel Scaling & Audit Logs",
    ],
  },
  {
    id: "business",
    name: "Business",
    monthlyPriceINR: 9999,
    annualPriceINR: 99990,
    description: "High-capacity omnichannel operations with custom roles, advanced API, and priority SLA.",
    limits: {
      seats: 25,
      channels: 45,
      contacts: 50000,
      broadcastsPerMonth: 50000,
      automations: 50,
    },
    features: [
      "Unlimited Monthly Broadcasts (50k recipients)",
      "Custom Team Roles & 250k API Requests/mo",
      "10,000 AI Credits/mo & Priority SLA",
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
