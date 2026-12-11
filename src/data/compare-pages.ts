export interface ComparisonRow {
  criterion: string;
  noxira: string;
  alternative: string;
  note?: string;
}

export interface ComparisonPage {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  lastReviewed: string;
  intro: string;
  subjectA: string;
  subjectB: string;
  rows: ComparisonRow[];
  limitations: string[];
  whenToChooseNoxira: string[];
  whenToConsiderAlternative: string[];
  relatedLinks: Array<{ href: string; label: string }>;
}

export const COMPARISON_PAGES: ComparisonPage[] = [
  {
    slug: "noxira-vs-salesmartly",
    title: "Noxira vs. SaleSmartly",
    seoTitle: "Noxira vs. SaleSmartly: Omnichannel Inbox & Workspace Comparison",
    description:
      "A factual comparison of Noxira and SaleSmartly across connected messaging channels, team inbox workflows, workspace isolation, and pricing transparency.",
    category: "Platform Comparison",
    lastReviewed: "2026-12-11",
    intro:
      "Both Noxira and SaleSmartly help businesses centralize customer conversations across social messaging apps and website live chat. Choosing between them depends on your channel mix, Telegram connection needs, team structure, and billing model.",
    subjectA: "Noxira",
    subjectB: "SaleSmartly",
    rows: [
      {
        criterion: "Core Positioning",
        noxira: "Omnichannel business messaging workspace with Unified Inbox, teams, contacts, and broadcasts.",
        alternative: "Omnichannel customer communication and live chat platform with multi-channel inbox.",
      },
      {
        criterion: "Supported Channels",
        noxira: "WhatsApp Business, Instagram Direct, Facebook Messenger, Telegram (Bot & Personal Account), Website Live Chat.",
        alternative: "Website live chat, WhatsApp, Facebook Messenger, Instagram, Telegram, Line, and email (varies by plan).",
      },
      {
        criterion: "Telegram Connection Modes",
        noxira: "Supports both Telegram Bot API (BotFather) and Telegram Personal Account (MTProto) in the same workspace.",
        alternative: "Supports Telegram Bot integration.",
      },
      {
        criterion: "Team Access & Roles",
        noxira: "Client Owner, Manager, and Agent roles with per-channel team access and Round Robin / Balanced / Manual routing.",
        alternative: "Multi-agent seat management and conversation assignment.",
      },
      {
        criterion: "Internal Collaboration",
        noxira: "Internal-only conversation notes, assignment history, tags, and saved replies.",
        alternative: "Internal notes and canned responses.",
      },
      {
        criterion: "Public API / Telephony",
        noxira: "Focused on dashboard-based omnichannel messaging; does not currently advertise public SMS/Voice APIs.",
        alternative: "Provides webhook/API integrations depending on tier.",
      },
    ],
    limitations: [
      "Noxira does not currently include an automated visual workflow builder or public programmable SMS/Voice APIs.",
      "Organizations requiring Line or email ticketing in the same inbox may prefer a tool with native email/Line connectors.",
    ],
    whenToChooseNoxira: [
      "You need both Telegram Bot and Telegram Personal Account support alongside WhatsApp, Instagram, Messenger, and Website Live Chat.",
      "You want strict workspace isolation, role-based team channel access, and transparent INR subscription tiers.",
    ],
    whenToConsiderAlternative: [
      "You require native email inbox threading or regional channels like Line not currently supported in Noxira.",
    ],
    relatedLinks: [
      { href: "/product/unified-inbox", label: "Explore Noxira Unified Inbox" },
      { href: "/channels/telegram", label: "Telegram Bot & Personal Guide" },
      { href: "/pricing", label: "View Noxira Pricing" },
    ],
  },
  {
    slug: "choosing-an-omnichannel-messaging-platform",
    title: "Choosing an Omnichannel Messaging Platform",
    seoTitle: "How to Choose an Omnichannel Messaging Platform for Business Teams",
    description:
      "A practical evaluation framework for comparing omnichannel business messaging platforms on channel coverage, team permissions, and data isolation.",
    category: "Buyer Guide",
    lastReviewed: "2026-12-11",
    intro:
      "Evaluating omnichannel messaging software goes beyond counting channel logos. Teams should assess how accounts are isolated, how conversations are routed to agents, and whether pricing aligns with actual team seats and broadcast usage.",
    subjectA: "Unified Omnichannel Workspace (e.g., Noxira)",
    subjectB: "Disconnected Native Messaging Apps",
    rows: [
      {
        criterion: "Conversation Visibility",
        noxira: "All connected channels flow into one shared inbox with consistent status and assignment.",
        alternative: "Messages remain siloed across separate phones, browser tabs, and personal logins.",
      },
      {
        criterion: "Account Security",
        noxira: "Agents reply through role-based workspace access without sharing raw channel credentials.",
        alternative: "Team members often share passwords or physical devices to answer customers.",
      },
      {
        criterion: "Multi-Account Support",
        noxira: "Connect multiple WhatsApp numbers, Pages, Instagram accounts, and Telegram bots independently.",
        alternative: "Manual switching between accounts increases missed messages.",
      },
      {
        criterion: "Handoff & Internal Notes",
        noxira: "Internal notes and assignment history stay private inside the conversation timeline.",
        alternative: "Context is lost in side chats or screenshots.",
      },
    ],
    limitations: [
      "Channel providers such as WhatsApp Business and Meta impose messaging windows and template policies regardless of which workspace platform you use.",
    ],
    whenToChooseNoxira: [
      "Your team handles customer inquiries across two or more messaging channels and needs clear ownership.",
      "You want one contact directory, saved replies, and segmented broadcast campaigns.",
    ],
    whenToConsiderAlternative: [
      "A solo operator handles fewer than a handful of daily chats on a single phone and does not need team routing.",
    ],
    relatedLinks: [
      { href: "/omnichannel-communication", label: "Omnichannel Communication Overview" },
      { href: "/product/team-management", label: "Team Management & Routing" },
    ],
  },
  {
    slug: "shared-inbox-software-comparison",
    title: "Shared Inbox Software Comparison",
    seoTitle: "Shared Inbox Software Comparison: Key Criteria for Support & Sales Teams",
    description:
      "Compare shared team inbox capabilities including assignment strategies, internal notes, saved replies, and multi-channel support.",
    category: "Buyer Guide",
    lastReviewed: "2026-12-11",
    intro:
      "Shared inbox software enables multiple agents to collaborate on incoming customer conversations without stepping on each other's toes. Here is how modern omnichannel shared inboxes compare to basic single-channel tools.",
    subjectA: "Omnichannel Shared Inbox (Noxira)",
    subjectB: "Single-Channel Shared Inbox",
    rows: [
      {
        criterion: "Supported Channels",
        noxira: "WhatsApp, Instagram Direct, Facebook Messenger, Telegram, and Website Live Chat.",
        alternative: "Typically limited to email or a single messaging app.",
      },
      {
        criterion: "Routing Options",
        noxira: "Manual Queue, Round Robin, and Balanced Workload routing per channel.",
        alternative: "Usually manual claim only.",
      },
      {
        criterion: "Saved Replies",
        noxira: "Searchable `/shortcut` canned replies categorized for Support, Billing, Sales, and FAQ.",
        alternative: "Basic text snippets without channel context.",
      },
      {
        criterion: "Contact Context",
        noxira: "Editable contact profile, tags, groups, and assignment history alongside the chat.",
        alternative: "Limited to sender display name or email.",
      },
    ],
    limitations: [
      "Noxira focuses on messaging channels and website live chat rather than traditional SMTP email ticketing.",
    ],
    whenToChooseNoxira: [
      "Your customers reach out primarily via WhatsApp, social DMs, Telegram, or website chat.",
    ],
    whenToConsiderAlternative: [
      "Your support operation is 100% email-based and does not use messaging apps.",
    ],
    relatedLinks: [
      { href: "/product/unified-inbox", label: "Unified Inbox Features" },
      { href: "/questions", label: "Common Inbox Questions" },
    ],
  },
  {
    slug: "whatsapp-and-social-messaging-management-software",
    title: "WhatsApp & Social Messaging Management Software",
    seoTitle: "WhatsApp & Social Messaging Management Software Guide",
    description:
      "Understand what to look for in WhatsApp Business and social messaging management software, including multi-account support, broadcasts, and team access.",
    category: "Channel Guide",
    lastReviewed: "2026-12-11",
    intro:
      "Managing WhatsApp Business alongside Instagram Direct, Facebook Messenger, and Telegram requires software that respects each provider's rules while giving teams a consistent daily workflow.",
    subjectA: "Noxira Multi-Channel Workspace",
    subjectB: "WhatsApp-Only Broadcast Tools",
    rows: [
      {
        criterion: "Channel Coverage",
        noxira: "Combines WhatsApp Business with Instagram, Messenger, Telegram, and Website Live Chat.",
        alternative: "Covers WhatsApp only; social DMs remain unmanaged.",
      },
      {
        criterion: "Broadcast Targeting",
        noxira: "Select specific connected channel accounts, contact groups, and tags before launching.",
        alternative: "Limited to a single WhatsApp sender.",
      },
      {
        criterion: "Two-Way Support",
        noxira: "Replies to broadcasts land directly in the Unified Inbox for team follow-up.",
        alternative: "Often lacks full multi-agent inbox assignment and internal notes.",
      },
    ],
    limitations: [
      "Outbound WhatsApp and Meta broadcasts must follow provider opt-in, template, and messaging-window policies.",
    ],
    whenToChooseNoxira: [
      "You want both outbound broadcasts and two-way customer support in one workspace.",
    ],
    whenToConsiderAlternative: [
      "You only send one-way transactional alerts and never handle replies.",
    ],
    relatedLinks: [
      { href: "/channels/whatsapp", label: "WhatsApp Business in Noxira" },
      { href: "/product/broadcasts", label: "Broadcast Campaigns" },
    ],
  },
];

export function getComparisonPage(slug: string): ComparisonPage | undefined {
  return COMPARISON_PAGES.find((p) => p.slug === slug);
}
