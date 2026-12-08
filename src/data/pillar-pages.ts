import type { PillarPageSpec } from "@/components/marketing/PillarPageClient";

export const PILLAR_PAGES: Record<"cpaas" | "omnichannel" | "businessMessaging", PillarPageSpec> = {
  cpaas: {
    path: "/cpaas-platform",
    eyebrow: "CPaaS Platform",
    h1: "Communication Platform as a Service for Modern Businesses",
    intro:
      "Noxira is an omnichannel business communication platform with CPaaS-oriented capabilities — enabling organizations to connect WhatsApp Business, Instagram Direct, Facebook Messenger, Telegram, and Website Live Chat into one workspace without building custom messaging infrastructure from scratch.",
    seoTitle: "Communication Platform as a Service (CPaaS) for Businesses",
    seoDescription:
      "Discover how Noxira delivers CPaaS-oriented omnichannel business communication: Unified Inbox, WhatsApp broadcasts, team routing, contact management, and analytics.",
    keywords: [
      "Communication Platform as a Service",
      "CPaaS platform",
      "CPaaS communication platform",
      "business communication platform",
      "CPaaS platform in India",
      "cloud communication platform",
    ],
    sections: [
      {
        eyebrow: "Understanding CPaaS",
        heading: "What Communication Platform as a Service (CPaaS) Means",
        paragraphs: [
          "Communication Platform as a Service (CPaaS) refers to cloud-based platforms that help businesses integrate real-time customer messaging into their daily operations without maintaining separate channel tools or custom webhook servers.",
          "While some developer-focused CPaaS vendors sell raw telecom APIs for voice or SMS, Noxira focuses on a ready-to-use, dashboard-based business communication workspace built around modern messaging channels, team collaboration, and customer engagement.",
        ],
        bullets: [
          "No telecom infrastructure or custom inbox frontend required",
          "Multi-channel connectivity managed through one tenant-isolated workspace",
          "Transparent separation between SaaS feature subscriptions and metered Communication Wallet usage",
        ],
      },
      {
        eyebrow: "Business Communication Workflows",
        heading: "How Noxira Unifies Omnichannel Messaging & Workflows",
        paragraphs: [
          "Instead of switching across WhatsApp phones, Instagram DMs, Facebook Pages, Telegram apps, and website chat tools, Noxira brings every conversation into a 3-panel Unified Inbox.",
          "Teams can assign threads, leave private internal notes, send saved replies, organize contacts into segmented groups, and run scheduled broadcast campaigns from one connected dashboard.",
        ],
        bullets: [
          "Supported channels: WhatsApp Business, Instagram Direct, Facebook Messenger, Telegram (Bot API & Personal MTProto), and Website Live Chat",
          "Deterministic routing: Manual, Round Robin, and Balanced Workload distribution",
          "Role-based access control for Owners, Managers, and Agents",
        ],
      },
      {
        eyebrow: "Engagement & Operations",
        heading: "Broadcasts, Contact Management, Automation & Analytics",
        paragraphs: [
          "Beyond reactive support, Noxira equips marketing and operations teams with structured contact profiles, tag and group segmentation, opt-in/DND consent tracking, and scheduled broadcast campaigns.",
          "Managers and Owners can review channel activity, open versus resolved conversation trends, team workload distribution, and campaign execution metrics inside Analytics & Reports.",
        ],
        bullets: [
          "Contacts & CRM: centralized profiles with channel identifiers and conversation history",
          "Automation: channel-to-team routing rules, saved replies, and Website Live Chat greetings",
          "Analytics & Reports: workspace-scoped visibility into team and campaign performance",
        ],
      },
      {
        eyebrow: "Accuracy & Scope",
        heading: "What Noxira Provides Today",
        paragraphs: [
          "Noxira is purpose-built for dashboard-managed omnichannel customer messaging, team inbox workflows, and segmented broadcasts. It does not claim or advertise raw programmable voice APIs, video APIs, or carrier telecom infrastructure.",
          "Businesses in India and globally use Noxira when they want immediate operational readiness across WhatsApp Business, social DMs, Telegram, and Website Live Chat.",
        ],
      },
    ],
    comparison: {
      heading: "CPaaS vs. Omnichannel, Business Messaging, Engagement & Inbox Software",
      subtitle:
        "How related business communication categories differ and where Noxira fits.",
      rows: [
        {
          term: "CPaaS Platform",
          focus: "Cloud communication capabilities enabling businesses to connect messaging channels and workflows.",
          howNoxiraFits:
            "Provides ready-to-use multi-channel connectivity, routing, broadcasts, and a prepaid Communication Wallet.",
        },
        {
          term: "Omnichannel Communication",
          focus: "Consistent customer conversations across WhatsApp, social, Telegram, and web chat.",
          howNoxiraFits:
            "Unifies all five supported channels inside one 3-panel inbox with shared customer profiles.",
        },
        {
          term: "Business Messaging Software",
          focus: "Day-to-day operational handling of inbound customer questions and outbound updates.",
          howNoxiraFits:
            "Equips teams with Saved Replies, tags, status tracking, and segmented broadcasts.",
        },
        {
          term: "Customer Engagement Platform",
          focus: "Building ongoing relationships across support, sales, and marketing touchpoints.",
          howNoxiraFits:
            "Combines Website Live Chat, Contact Groups, Campaigns, and reply handoffs.",
        },
        {
          term: "Unified Inbox Software",
          focus: "Multi-agent shared queue for triaging, assigning, and resolving threads.",
          howNoxiraFits:
            "Offers Manual, Round Robin, and Balanced routing plus private Internal Notes.",
        },
      ],
    },
    useCases: [
      {
        title: "Small & Growing Businesses",
        detail: "Replace scattered phones and browser tabs with one shared team inbox.",
        href: "/solutions/small-business",
      },
      {
        title: "Marketing & Digital Agencies",
        detail: "Manage multiple WhatsApp numbers, Instagram handles, and Telegram bots with team isolation.",
        href: "/solutions/agencies",
      },
      {
        title: "Ecommerce & Support Teams",
        detail: "Handle pre-sale live chat, WhatsApp order inquiries, and post-purchase support.",
        href: "/solutions/ecommerce",
      },
    ],
    faqs: [
      {
        question: "Does Noxira require developers to build a custom inbox or API integration?",
        answer:
          "No. Noxira is a ready-to-use workspace where teams connect supported channels, configure routing, and manage conversations directly from the dashboard.",
      },
      {
        question: "Which channels are supported inside Noxira?",
        answer:
          "Noxira supports WhatsApp Business, Instagram Direct, Facebook Messenger, Telegram (both BotFather Bot API and Personal MTProto accounts), and Website Live Chat.",
      },
      {
        question: "Does Noxira offer programmable SMS, Voice, or Video APIs?",
        answer:
          "No. Noxira is a dashboard-based omnichannel business communication platform focused on messaging channels, team inbox workflows, broadcasts, and live chat rather than raw telecom voice or video APIs.",
      },
      {
        question: "How does billing work for platform features versus message usage?",
        answer:
          "Workspace features, team seats, and channel allowances are governed by your SaaS subscription plan, while metered WhatsApp Business and SMS provider charges are tracked separately in a prepaid Communication Wallet.",
      },
    ],
    relatedLinks: [
      { label: "Omnichannel Communication", href: "/omnichannel-communication" },
      { label: "Business Messaging", href: "/business-messaging" },
      { label: "Unified Inbox", href: "/product/unified-inbox" },
      { label: "Broadcasts & Campaigns", href: "/product/broadcasts" },
      { label: "WhatsApp Business", href: "/channels/whatsapp" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  omnichannel: {
    path: "/omnichannel-communication",
    eyebrow: "Omnichannel Communication",
    h1: "Omnichannel Communication Platform for Connected Customer Conversations",
    intro:
      "Bring WhatsApp Business, Instagram Direct, Facebook Messenger, Telegram, and Website Live Chat together so customers experience consistent, context-aware conversations across every channel.",
    seoTitle: "Omnichannel Communication Platform & Messaging Software",
    seoDescription:
      "Centralize WhatsApp, Instagram, Facebook Messenger, Telegram, and Website Live Chat in Noxira's omnichannel communication platform with smart team routing.",
    keywords: [
      "omnichannel communication platform",
      "omnichannel messaging platform",
      "omnichannel messaging software",
      "omnichannel customer communication",
      "customer conversation management",
      "omnichannel messaging platform in India",
    ],
    sections: [
      {
        eyebrow: "Core Concept",
        heading: "What Omnichannel Communication Means for Businesses",
        paragraphs: [
          "Customers reach out wherever it is most convenient — asking a pre-sale question on Website Live Chat, following up on WhatsApp, or replying to a brand story on Instagram Direct.",
          "Omnichannel communication ensures your team sees all of those threads inside one connected workspace with shared customer history, rather than treating every app as an isolated silo.",
        ],
      },
      {
        eyebrow: "Omnichannel vs. Multichannel",
        heading: "Omnichannel vs. Multichannel Messaging",
        paragraphs: [
          "Multichannel messaging simply means being present on several apps at once — often managed on separate phones or browser tabs with no shared context.",
          "Omnichannel messaging unifies those channels behind one shared inbox, unified contact profiles, consistent team assignment rules, and workspace-wide reporting.",
        ],
        bullets: [
          "Multichannel: separate logins, duplicated effort, lost context between channels",
          "Omnichannel in Noxira: one 3-panel Unified Inbox, role-based access, and channel-aware replies",
        ],
      },
      {
        eyebrow: "Team Collaboration",
        heading: "Centralized Conversations, Assignment & Customer Context",
        paragraphs: [
          "Inside Noxira, incoming messages resolve to the exact connected account or bot and enter the mapped team queue automatically via Manual, Round Robin, or Balanced Workload routing.",
          "Agents view customer phone numbers, handles, tags, and prior threads right beside the chat, and collaborate privately using Internal Notes.",
        ],
      },
      {
        eyebrow: "Channel-Specific Fidelity",
        heading: "Respecting Each Channel's Rules & Architecture",
        paragraphs: [
          "While threads live together in the Unified Inbox, Noxira preserves each channel's technical boundaries — such as Meta Cloud API template rules for WhatsApp and the separation between Telegram Personal Accounts (MTProto) and Telegram Bots (Bot API).",
        ],
      },
    ],
    useCases: [
      {
        title: "WhatsApp Business",
        detail: "Connect multiple WhatsApp Business numbers with team routing and opt-in broadcasts.",
        href: "/channels/whatsapp",
      },
      {
        title: "Telegram (Bot & Personal)",
        detail: "Connect BotFather bots and MTProto personal accounts with isolated conversation identity.",
        href: "/channels/telegram",
      },
      {
        title: "Website Live Chat",
        detail: "Embed a branded chat widget with pre-chat fields routed straight to the Unified Inbox.",
        href: "/channels/website-chat",
      },
    ],
    faqs: [
      {
        question: "How is omnichannel different from multichannel in Noxira?",
        answer:
          "Instead of checking five separate apps, Noxira connects WhatsApp, Instagram, Messenger, Telegram, and Website Live Chat into one Unified Inbox with shared contacts, routing, and reporting.",
      },
      {
        question: "Do replies always go back through the channel the customer used?",
        answer:
          "Yes. Every conversation tracks its originating channel account or bot, so agent replies always dispatch through that exact channel.",
      },
    ],
    relatedLinks: [
      { label: "Unified Inbox", href: "/product/unified-inbox" },
      { label: "WhatsApp Business", href: "/channels/whatsapp" },
      { label: "Instagram Direct", href: "/channels/instagram" },
      { label: "Facebook Messenger", href: "/channels/facebook-messenger" },
      { label: "Telegram", href: "/channels/telegram" },
      { label: "Website Live Chat", href: "/channels/website-chat" },
      { label: "CPaaS Platform", href: "/cpaas-platform" },
    ],
  },
  businessMessaging: {
    path: "/business-messaging",
    eyebrow: "Business Messaging",
    h1: "Business Messaging Platform for Support, Sales, and Campaigns",
    intro:
      "Turn fragmented customer chats into structured business workflows. Noxira gives support, sales, and marketing teams one operational hub for daily customer messaging, contact segmentation, and compliant broadcasts.",
    seoTitle: "Business Messaging Platform & Customer Messaging Software",
    seoDescription:
      "Streamline customer support, sales follow-ups, and segmented broadcasts with Noxira's business messaging platform and shared team inbox.",
    keywords: [
      "business messaging platform",
      "business messaging software",
      "customer messaging software",
      "business messaging management",
      "business messaging software in India",
      "customer engagement software",
    ],
    sections: [
      {
        eyebrow: "Operational Control",
        heading: "Structured Business Messaging Management",
        paragraphs: [
          "As customer message volume grows, ad-hoc replies on personal devices break down quickly. Inquiries go unanswered, teammates reply twice to the same customer, and managers have no visibility.",
          "Noxira replaces ad-hoc messaging with clear ownership: Open, Unread, and Resolved statuses, agent assignments, Saved Replies, and role-based channel access.",
        ],
      },
      {
        eyebrow: "Outbound Campaigns",
        heading: "Broadcasts & Segmented Customer Engagement",
        paragraphs: [
          "Organize contacts into targeted groups with tags and opt-in/DND flags, compose campaigns in Broadcasts, preview messages, and schedule launches with delivery tracking.",
          "When customers reply to a campaign, their responses land directly in the Unified Inbox so sales or support reps can continue the conversation seamlessly.",
        ],
      },
      {
        eyebrow: "Contacts & Context",
        heading: "Centralized Customer Profiles & Team Handoffs",
        paragraphs: [
          "Every conversation links to a unified contact record containing phone numbers, social handles, tags, and historical threads — eliminating repetitive questions during shift changes or escalations.",
        ],
      },
      {
        eyebrow: "Visibility",
        heading: "Measurable Workflows Without Guesswork",
        paragraphs: [
          "Track conversation counts by channel, monitor active team workload, and inspect campaign status inside Analytics & Reports — helping business owners staff queues accurately.",
        ],
      },
    ],
    useCases: [
      {
        title: "Customer Support Teams",
        detail: "Distribute support threads fairly and collaborate privately with Internal Notes.",
        href: "/solutions/customer-support",
      },
      {
        title: "Sales Teams",
        detail: "Route inbound leads from WhatsApp, Instagram, and web chat to sales reps.",
        href: "/solutions/sales-teams",
      },
      {
        title: "Marketing Teams",
        detail: "Run segmented broadcast campaigns and convert replies inside the Unified Inbox.",
        href: "/solutions/marketing-teams",
      },
    ],
    faqs: [
      {
        question: "Who is Noxira's business messaging platform built for?",
        answer:
          "Noxira is designed for small and medium businesses, marketing agencies, ecommerce brands, customer support teams, and sales teams managing multiple customer messaging channels.",
      },
      {
        question: "Can we separate sales, support, and marketing access in one workspace?",
        answer:
          "Yes. Owners can create teams, map specific channels to each team, and assign Owner, Manager, or Agent roles.",
      },
    ],
    relatedLinks: [
      { label: "CPaaS Platform", href: "/cpaas-platform" },
      { label: "Omnichannel Communication", href: "/omnichannel-communication" },
      { label: "Broadcasts & Campaigns", href: "/product/broadcasts" },
      { label: "Contacts & CRM", href: "/product/contacts" },
      { label: "Team Management", href: "/product/team-management" },
    ],
  },
};
