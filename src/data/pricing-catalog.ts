export interface SeededPlan {
  key: "starter" | "growth" | "professional" | "business" | "enterprise";
  name: string;
  description: string;
  isFeatured: boolean;
  isEnterprise: boolean;
  trialDays: number;
  monthlyPrice: number;
  annualPrice: number;
  additionalSeatPrice?: number;
  additionalChannelPrice?: number;
  limits: {
    seats: string;
    whatsapp: string;
    facebook: string;
    instagram: string;
    telegramBot: string;
    telegramPersonal: string;
    widgets: string;
    contacts: string;
    broadcastsPerMonth: string;
    broadcastRecipientsPerMonth: string;
    storage: string;
  };
  features: Array<{ label: string; enabled: boolean }>;
}

export const SEEDED_PLANS: SeededPlan[] = [
  {
    key: "starter",
    name: "Starter",
    description: "Essential omnichannel inbox and messaging for small teams getting started.",
    isFeatured: false,
    isEnterprise: false,
    trialDays: 14,
    monthlyPrice: 999,
    annualPrice: 9990,
    additionalSeatPrice: 299,
    additionalChannelPrice: 399,
    limits: {
      seats: "2 Seats",
      whatsapp: "1 Number",
      facebook: "1 Page",
      instagram: "1 Account",
      telegramBot: "1 Bot",
      telegramPersonal: "1 Personal",
      widgets: "1 Widget",
      contacts: "500",
      broadcastsPerMonth: "5 / mo",
      broadcastRecipientsPerMonth: "500 / mo",
      storage: "512 MB",
    },
    features: [
      { label: "Unified Inbox (WhatsApp, FB, IG, Telegram)", enabled: true },
      { label: "Website Live Chat Widget", enabled: true },
      { label: "Contacts & Broadcasts", enabled: true },
      { label: "Team Assignment & Basic Analytics", enabled: true },
      { label: "Advanced Analytics & Audit Logs", enabled: false },
      { label: "Custom Team Roles & Priority Support", enabled: false },
    ],
  },
  {
    key: "growth",
    name: "Growth",
    description: "Built for growing teams scaling multi-channel customer support and campaigns.",
    isFeatured: false,
    isEnterprise: false,
    trialDays: 14,
    monthlyPrice: 2499,
    annualPrice: 24990,
    additionalSeatPrice: 249,
    additionalChannelPrice: 349,
    limits: {
      seats: "5 Seats",
      whatsapp: "1 Number",
      facebook: "2 Pages",
      instagram: "2 Accounts",
      telegramBot: "2 Bots",
      telegramPersonal: "2 Personal",
      widgets: "2 Widgets",
      contacts: "2,500",
      broadcastsPerMonth: "20 / mo",
      broadcastRecipientsPerMonth: "2,500 / mo",
      storage: "2 GB",
    },
    features: [
      { label: "Unified Inbox (WhatsApp, FB, IG, Telegram)", enabled: true },
      { label: "Website Live Chat Widget", enabled: true },
      { label: "Contacts & Broadcasts", enabled: true },
      { label: "Team Assignment & Basic Analytics", enabled: true },
      { label: "Advanced Analytics & Audit Logs", enabled: false },
      { label: "Custom Team Roles & Priority Support", enabled: false },
    ],
  },
  {
    key: "professional",
    name: "Professional",
    description: "Advanced routing, analytics, and team collaboration tools for established brands.",
    isFeatured: true,
    isEnterprise: false,
    trialDays: 14,
    monthlyPrice: 4999,
    annualPrice: 49990,
    additionalSeatPrice: 199,
    additionalChannelPrice: 299,
    limits: {
      seats: "10 Seats",
      whatsapp: "3 Numbers",
      facebook: "5 Pages",
      instagram: "5 Accounts",
      telegramBot: "5 Bots",
      telegramPersonal: "3 Personal",
      widgets: "5 Widgets",
      contacts: "10,000",
      broadcastsPerMonth: "50 / mo",
      broadcastRecipientsPerMonth: "10,000 / mo",
      storage: "1 GB+",
    },
    features: [
      { label: "Unified Inbox (WhatsApp, FB, IG, Telegram)", enabled: true },
      { label: "Website Live Chat Widget", enabled: true },
      { label: "Contacts & Broadcasts", enabled: true },
      { label: "Team Assignment & Advanced Analytics", enabled: true },
      { label: "Advanced Audit Logs", enabled: true },
      { label: "Priority Support", enabled: true },
    ],
  },
  {
    key: "business",
    name: "Business",
    description: "High-capacity omnichannel operations with custom roles, audit logs, and priority SLA.",
    isFeatured: false,
    isEnterprise: false,
    trialDays: 14,
    monthlyPrice: 9999,
    annualPrice: 99990,
    additionalSeatPrice: 149,
    additionalChannelPrice: 249,
    limits: {
      seats: "25 Seats",
      whatsapp: "5 Numbers",
      facebook: "10 Pages",
      instagram: "10 Accounts",
      telegramBot: "10 Bots",
      telegramPersonal: "5 Personal",
      widgets: "10 Widgets",
      contacts: "50,000",
      broadcastsPerMonth: "Unlimited",
      broadcastRecipientsPerMonth: "50,000 / mo",
      storage: "2 GB+",
    },
    features: [
      { label: "Unified Inbox (WhatsApp, FB, IG, Telegram)", enabled: true },
      { label: "Website Live Chat Widget", enabled: true },
      { label: "Unlimited Monthly Broadcasts", enabled: true },
      { label: "Custom Team Roles & Permissions", enabled: true },
      { label: "Advanced Analytics & Audit Logs", enabled: true },
      { label: "Priority SLA Support", enabled: true },
    ],
  },
  {
    key: "enterprise",
    name: "Enterprise",
    description: "Custom contract pricing, dedicated infrastructure, unlimited allowances, and postpaid options.",
    isFeatured: false,
    isEnterprise: true,
    trialDays: 0,
    monthlyPrice: 0,
    annualPrice: 0,
    limits: {
      seats: "Unlimited",
      whatsapp: "Unlimited",
      facebook: "Unlimited",
      instagram: "Unlimited",
      telegramBot: "Unlimited",
      telegramPersonal: "Unlimited",
      widgets: "Unlimited",
      contacts: "Unlimited",
      broadcastsPerMonth: "Unlimited",
      broadcastRecipientsPerMonth: "Unlimited",
      storage: "Unlimited",
    },
    features: [
      { label: "All Platform & Channel Features Unlocked", enabled: true },
      { label: "Unlimited Seats, Channels, Contacts & Broadcasts", enabled: true },
      { label: "Custom Team Roles & Advanced Audit Logs", enabled: true },
      { label: "Dedicated Infrastructure & Postpaid Billing", enabled: true },
    ],
  },
];

export interface SeededAddOn {
  key: string;
  name: string;
  description: string;
  price: number;
  unitLabel: string;
  eligiblePlans: string;
}

export const SEEDED_ADDONS: SeededAddOn[] = [
  {
    key: "extra_seat",
    name: "Additional Team Seat",
    description: "Add an extra team member seat to your workspace.",
    price: 249,
    unitLabel: "per seat / month",
    eligiblePlans: "Starter, Growth, Professional, Business",
  },
  {
    key: "extra_whatsapp_number",
    name: "Additional WhatsApp Number",
    description: "Connect an additional WhatsApp Business phone number.",
    price: 499,
    unitLabel: "per number / month",
    eligiblePlans: "Starter, Growth, Professional, Business",
  },
  {
    key: "extra_facebook_page",
    name: "Additional Facebook Page",
    description: "Connect an additional Facebook Messenger page.",
    price: 299,
    unitLabel: "per page / month",
    eligiblePlans: "Starter, Growth, Professional, Business",
  },
  {
    key: "extra_instagram_account",
    name: "Additional Instagram Account",
    description: "Connect an additional Instagram Direct Messaging account.",
    price: 299,
    unitLabel: "per account / month",
    eligiblePlans: "Starter, Growth, Professional, Business",
  },
  {
    key: "extra_website_widget",
    name: "Additional Website Widget",
    description: "Deploy an additional live chat widget on another domain.",
    price: 299,
    unitLabel: "per widget / month",
    eligiblePlans: "Starter, Growth, Professional, Business",
  },
  {
    key: "advanced_analytics_addon",
    name: "Advanced Analytics",
    description: "Unlock advanced funnel, SLA, and conversion analytics.",
    price: 799,
    unitLabel: "flat / month",
    eligiblePlans: "Starter, Growth",
  },
];
