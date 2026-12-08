export interface ChannelPageSpec {
  slug: string;
  name: string;
  headline: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  whatItDoes: string;
  howToConnect: string[];
  incomingAndReply: string;
  inboxIntegration: string;
  prerequisites: string[];
  faqs: Array<{ question: string; answer: string }>;
  relatedLinks: Array<{ label: string; href: string }>;
  telegramModes?: {
    personal: {
      title: string;
      summary: string;
      bullets: string[];
    };
    bot: {
      title: string;
      summary: string;
      bullets: string[];
    };
  };
}

export const CHANNEL_PAGES: Record<string, ChannelPageSpec> = {
  whatsapp: {
    slug: "whatsapp",
    name: "WhatsApp Business",
    headline: "Connect WhatsApp Business Numbers to One Shared Team Inbox.",
    description:
      "Manage customer conversations across one or more WhatsApp Business phone numbers with team assignment, saved replies, and contact context.",
    seoTitle: "WhatsApp Business Messaging Platform & Shared Inbox",
    seoDescription:
      "Connect WhatsApp Business numbers to Noxira's Unified Inbox with team routing, multi-number support, segmented broadcasts, and contact history.",
    keywords: [
      "WhatsApp Business messaging platform",
      "WhatsApp shared inbox",
      "WhatsApp team inbox",
      "WhatsApp Business integration",
      "WhatsApp broadcast platform",
    ],
    whatItDoes:
      "Noxira links your WhatsApp Business accounts so incoming customer messages appear inside the Unified Inbox and authorized agents can reply from one centralized workspace.",
    howToConnect: [
      "Open Channels in your Noxira workspace and click Connect WhatsApp.",
      "Enter your registered business phone number (E.164 format), display name, and optional handle.",
      "Assign one or more teams and choose a default routing strategy (Manual, Round Robin, or Balanced).",
    ],
    incomingAndReply:
      "Incoming WhatsApp messages resolve to the matching connected number, create or update the customer conversation, apply team routing rules, and let authorized agents reply directly from the Unified Inbox.",
    inboxIntegration:
      "Every WhatsApp thread supports agent assignment, internal team notes, custom tags, saved replies, status tracking (Open, Unread, Resolved), and customer profile context.",
    prerequisites: [
      "Active WhatsApp Business API / Meta Cloud API configuration",
      "WhatsApp channel entitlement enabled on your workspace subscription plan",
      "Messaging usage charges for metered WhatsApp sends are tracked separately in your Communication Wallet",
      "Outbound WhatsApp messages outside active customer care windows and broadcasts must follow Meta's official template approval and customer opt-in policies",
    ],
    faqs: [
      {
        question: "Can multiple agents reply from the same WhatsApp Business number?",
        answer:
          "Yes. Once connected to Noxira, authorized team members can handle incoming WhatsApp conversations concurrently inside the Unified Inbox using assignment, internal notes, and saved replies.",
      },
      {
        question: "Can I connect more than one WhatsApp Business number?",
        answer:
          "Yes, subject to your subscription plan's channel limits. Each connected number can be mapped to specific teams with its own routing strategy.",
      },
      {
        question: "Does Noxira support unrestricted bulk WhatsApp messaging?",
        answer:
          "No. Noxira enforces customer consent flags (opt-in / DND) and requires adherence to official WhatsApp Business / Meta Cloud API messaging policies and approved templates.",
      },
    ],
    relatedLinks: [
      { label: "Unified Inbox", href: "/product/unified-inbox" },
      { label: "Broadcasts & Campaigns", href: "/product/broadcasts" },
      { label: "Team Management", href: "/product/team-management" },
      { label: "Omnichannel Communication", href: "/omnichannel-communication" },
    ],
  },
  instagram: {
    slug: "instagram",
    name: "Instagram Direct",
    headline: "Handle Instagram Direct Messages Across Brand Accounts.",
    description:
      "Bring Instagram Business DMs into Noxira's Unified Inbox so support and sales teams never miss customer inquiries.",
    seoTitle: "Instagram Direct Messaging Management & Shared Inbox",
    seoDescription:
      "Connect multiple Instagram Business accounts to Noxira and manage Direct messages alongside WhatsApp, Messenger, and Telegram in one shared inbox.",
    keywords: [
      "Instagram Direct messaging management",
      "Instagram business inbox",
      "social messaging management platform",
      "Instagram DM team inbox",
    ],
    whatItDoes:
      "Noxira connects your professional Instagram accounts to route Direct messages into team-managed queues without sharing Instagram account passwords with agents.",
    howToConnect: [
      "Navigate to Channels and select Connect Instagram.",
      "Provide your Instagram Business account identifier, display name, and @handle.",
      "Select which teams can access incoming DMs and configure your default routing team.",
    ],
    incomingAndReply:
      "Customer DMs arrive in the Unified Inbox tagged with the originating Instagram account, and authorized agents reply using the exact connected account.",
    inboxIntegration:
      "Manage multiple brand or regional Instagram accounts side by side with unified filtering, internal notes, and conversation tags.",
    prerequisites: [
      "Professional / Business Instagram account",
      "Instagram channel entitlement included in your active Noxira plan",
    ],
    faqs: [
      {
        question: "Do team members need my Instagram password to reply to DMs?",
        answer:
          "No. Agents reply inside Noxira's Unified Inbox using role-based workspace permissions, so you never share Instagram login credentials.",
      },
      {
        question: "Can we connect multiple Instagram accounts for different brands?",
        answer:
          "Yes. Within your plan's channel allowance, you can connect multiple Instagram accounts and route each one to its dedicated team.",
      },
    ],
    relatedLinks: [
      { label: "Social Messaging", href: "/product/social-messaging" },
      { label: "Unified Inbox", href: "/product/unified-inbox" },
      { label: "Solutions for Ecommerce", href: "/solutions/ecommerce" },
      { label: "Solutions for Agencies", href: "/solutions/agencies" },
    ],
  },
  "facebook-messenger": {
    slug: "facebook-messenger",
    name: "Facebook Messenger",
    headline: "Route Facebook Page Conversations Straight to Your Teams.",
    description:
      "Connect one or multiple Facebook Pages independently and manage Messenger inquiries from one organized inbox.",
    seoTitle: "Facebook Messenger Business Inbox & Team Routing",
    seoDescription:
      "Connect multiple Facebook Pages to Noxira's Unified Inbox with team access controls, internal notes, and automated conversation routing.",
    keywords: [
      "Facebook Messenger business inbox",
      "Facebook Page messaging software",
      "omnichannel customer communication",
      "Messenger team inbox",
    ],
    whatItDoes:
      "Noxira connects your Facebook Pages so customer inquiries sent through Messenger flow into one shared workspace with clear page attribution.",
    howToConnect: [
      "Open Channels and choose Connect Messenger.",
      "Enter your Facebook Page ID, display name, and optional @username.",
      "Assign teams and choose Manual, Round Robin, or Balanced conversation routing.",
    ],
    incomingAndReply:
      "Messages sent to each connected Facebook Page create or update conversations scoped to that exact Page, ensuring replies always dispatch from the right Page.",
    inboxIntegration:
      "Agents view customer history, collaborate with private internal notes, and update conversation statuses without needing direct Facebook Business Manager access.",
    prerequisites: [
      "Active Facebook Page with Messenger enabled",
      "Facebook Messenger channel entitlement on your workspace plan",
    ],
    faqs: [
      {
        question: "How does Noxira handle multiple Facebook Pages?",
        answer:
          "Each connected Facebook Page retains its own channel identity, team access controls, and routing rules so replies always send from the exact Page the customer messaged.",
      },
      {
        question: "Can Messenger chats be assigned automatically to agents?",
        answer:
          "Yes. You can configure Manual, Round Robin, or Balanced workload routing per connected Facebook Page.",
      },
    ],
    relatedLinks: [
      { label: "Unified Inbox", href: "/product/unified-inbox" },
      { label: "Team Management", href: "/product/team-management" },
      { label: "Automation", href: "/product/automation" },
      { label: "Omnichannel Communication", href: "/omnichannel-communication" },
    ],
  },
  telegram: {
    slug: "telegram",
    name: "Telegram",
    headline: "Two Independent Ways to Connect Telegram in Noxira.",
    description:
      "Choose between connecting a Personal Telegram Account via MTProto or connecting multiple Telegram Bots via BotFather tokens and dedicated HTTPS webhooks.",
    seoTitle: "Telegram Bot & Personal Account (MTProto) Integration",
    seoDescription:
      "Connect Personal Telegram Accounts via MTProto and multiple Telegram Bots via BotFather API and HTTPS webhooks to Noxira's Unified Inbox.",
    keywords: [
      "Telegram business messaging",
      "Telegram Bot shared inbox",
      "Telegram MTProto business inbox",
      "multi-bot Telegram management",
    ],
    whatItDoes:
      "Noxira supports two distinct Telegram connection architectures—Personal Telegram Accounts and Telegram Bots—kept completely separate at the authorization and transport layer while sharing the same Unified Inbox.",
    howToConnect: [
      "Personal Telegram Account: Enter your international phone number, confirm the Telegram verification code, and enter your two-step verification password if enabled.",
      "Telegram Bot: Create a bot with @BotFather (/newbot), paste the bot token, verify via Telegram getMe, and confirm Noxira's dedicated HTTPS webhook registration.",
      "Assign teams and routing rules to each connected Telegram account or bot independently.",
    ],
    incomingAndReply:
      "Personal accounts synchronize private 1:1 chats via encrypted MTProto sessions; Telegram Bots receive real-time webhook updates verified with X-Telegram-Bot-Api-Secret-Token and reply via the official Bot API.",
    inboxIntegration:
      "Each bot and personal account keeps its own conversation identity so conversations never merge across bots, while agents manage all threads in one Unified Inbox.",
    prerequisites: [
      "Personal Account: Active Telegram account and server-configured TELEGRAM_API_ID / TELEGRAM_API_HASH",
      "Telegram Bot: Valid BotFather token and HTTPS PUBLIC_API_URL for Telegram setWebhook verification",
      "Telegram Bot rule: A bot can only message users who have opened the bot and pressed Start or sent a message first",
    ],
    telegramModes: {
      personal: {
        title: "Personal Telegram Account (MTProto)",
        summary:
          "Authorize an existing personal Telegram account directly using phone number verification and optional 2FA.",
        bullets: [
          "MTProto authorization with phone number, verification code, and SRP 2FA password support",
          "AES-256-GCM encrypted session storage with per-connection worker management",
          "Syncs private 1:1 conversations while skipping Telegram system OTP service notifications (777000)",
          "Full disconnect & remote Telegram session logout support while preserving chat history",
        ],
      },
      bot: {
        title: "Telegram Bot (Multi-Bot BotFather API)",
        summary:
          "Connect multiple branded Telegram Bots per workspace using official BotFather tokens and isolated HTTPS webhooks.",
        bullets: [
          "Guided BotFather setup with live getMe validation and existing external webhook conflict warnings",
          "Unique per-connection HTTPS webhook URL with constant-time X-Telegram-Bot-Api-Secret-Token verification",
          "Supports text, /start commands, photos, documents, videos, audio, and voice attachments",
          "Multi-bot support per workspace, health checks (getWebhookInfo), internal renaming, and QR bot link sharing",
        ],
      },
    },
    faqs: [
      {
        question: "What is the difference between Telegram Personal Account and Telegram Bot in Noxira?",
        answer:
          "A Telegram Personal Account connects via MTProto using phone verification and syncs private 1:1 chats. A Telegram Bot connects via an official BotFather token and dedicated HTTPS webhook, and can only message users who have started the bot.",
      },
      {
        question: "Can I connect multiple Telegram Bots in one workspace?",
        answer:
          "Yes. Noxira supports multi-bot connections per workspace, each with its own webhook URL, secret token, team permissions, and isolated conversation identity.",
      },
    ],
    relatedLinks: [
      { label: "Unified Inbox", href: "/product/unified-inbox" },
      { label: "Social Messaging", href: "/product/social-messaging" },
      { label: "Implementation Guides", href: "/resources/guides" },
      { label: "Business Messaging", href: "/business-messaging" },
    ],
  },
  "website-chat": {
    slug: "website-chat",
    name: "Website Live Chat",
    headline: "Engage Website Visitors Directly From Your Unified Inbox.",
    description:
      "Embed a branded chat widget on your website with welcome messages, offline handling, and pre-chat visitor fields.",
    seoTitle: "Website Live Chat Widget for Customer Conversations",
    seoDescription:
      "Add a customizable live chat widget to your website with pre-chat fields and manage visitor conversations in Noxira's Unified Inbox.",
    keywords: [
      "website live chat widget",
      "website live chat software",
      "live chat omnichannel inbox",
      "customer chat widget",
    ],
    whatItDoes:
      "Noxira provides a customizable Website Chat Widget that captures visitor questions on your website and streams them into the same Unified Inbox used for social channels.",
    howToConnect: [
      "Open Website Chat Widgets in your Noxira dashboard and create a new widget.",
      "Customize widget colors, title, welcome/offline messages, allowed domains, and pre-chat fields.",
      "Copy the generated script snippet and paste it onto your website.",
    ],
    incomingAndReply:
      "When a visitor submits a message in the widget, Noxira creates a live conversation in your inbox and pushes agent replies back to the visitor's active widget session.",
    inboxIntegration:
      "Website chat threads appear alongside WhatsApp, Messenger, Instagram, and Telegram conversations with full team assignment and internal notes.",
    prerequisites: [
      "Website widget entitlement enabled on your Noxira plan",
      "Configured allowed website origin domains for the widget embed",
    ],
    faqs: [
      {
        question: "Can I restrict which domains are allowed to load the chat widget?",
        answer:
          "Yes. Each Website Chat Widget in Noxira lets you configure allowed origin domains along with custom colors, welcome greetings, and offline messages.",
      },
      {
        question: "Do website chat messages go into the same inbox as WhatsApp and Instagram?",
        answer:
          "Yes. Website Live Chat threads appear in the exact same 3-panel Unified Inbox with full team routing, internal notes, and contact profiles.",
      },
    ],
    relatedLinks: [
      { label: "Website Live Chat Product", href: "/product/live-chat" },
      { label: "Unified Inbox", href: "/product/unified-inbox" },
      { label: "Automation", href: "/product/automation" },
      { label: "CPaaS Platform", href: "/cpaas-platform" },
    ],
  },
};
