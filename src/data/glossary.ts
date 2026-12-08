export interface GlossaryTerm {
  term: string;
  category: string;
  definition: string;
  relatedHref?: string;
  relatedLabel?: string;
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: "CPaaS (Communication Platform as a Service)",
    category: "Platform Category",
    definition:
      "A cloud-based communication model that enables businesses to connect messaging channels and customer communication workflows without building or maintaining raw messaging infrastructure.",
    relatedHref: "/cpaas-platform",
    relatedLabel: "Noxira CPaaS Platform",
  },
  {
    term: "Omnichannel Communication",
    category: "Messaging Strategy",
    definition:
      "Unifying customer conversations across WhatsApp, Instagram Direct, Facebook Messenger, Telegram, and Website Live Chat inside one shared workspace with persistent customer context.",
    relatedHref: "/omnichannel-communication",
    relatedLabel: "Omnichannel Communication",
  },
  {
    term: "Unified Inbox",
    category: "Core Product",
    definition:
      "A centralized 3-panel queue where authorized agents view conversation lists, exchange messages or private Internal Notes, and inspect customer profiles across every connected channel.",
    relatedHref: "/product/unified-inbox",
    relatedLabel: "Unified Inbox",
  },
  {
    term: "Round Robin Routing",
    category: "Automation & Routing",
    definition:
      "A deterministic assignment rule that distributes incoming customer conversations sequentially across available online agents in the default assigned team.",
    relatedHref: "/product/automation",
    relatedLabel: "Automation & Routing",
  },
  {
    term: "Balanced Workload Routing",
    category: "Automation & Routing",
    definition:
      "An assignment strategy that routes new incoming conversations to the online agent in the mapped team who currently has the fewest active open chats.",
    relatedHref: "/product/team-management",
    relatedLabel: "Team Management",
  },
  {
    term: "Telegram MTProto (Personal Account)",
    category: "Channel Architecture",
    definition:
      "Telegram's encrypted client protocol used by Noxira to authorize and synchronize private 1:1 chats for Personal Telegram Accounts with phone verification and optional 2FA.",
    relatedHref: "/channels/telegram",
    relatedLabel: "Telegram Integration",
  },
  {
    term: "Telegram Bot API (BotFather)",
    category: "Channel Architecture",
    definition:
      "Telegram's official bot interface used by Noxira to connect multiple branded Telegram Bots per workspace via BotFather tokens and isolated HTTPS webhooks.",
    relatedHref: "/channels/telegram",
    relatedLabel: "Telegram Integration",
  },
  {
    term: "Communication Wallet",
    category: "Billing & Metering",
    definition:
      "A prepaid usage wallet inside Noxira that meters external provider messaging charges (such as WhatsApp Business and SMS sends) separately from SaaS subscription seat and channel allowances.",
    relatedHref: "/pricing",
    relatedLabel: "Pricing & Plans",
  },
  {
    term: "Opt-In Consent & DND Flags",
    category: "Compliance",
    definition:
      "Contact-level permission flags tracked in Noxira Contacts & CRM so segmented broadcast campaigns respect customer messaging preferences and applicable channel policies.",
    relatedHref: "/product/contacts",
    relatedLabel: "Contacts & CRM",
  },
  {
    term: "Internal Notes",
    category: "Team Collaboration",
    definition:
      "Private messages posted inside a conversation timeline that are visible only to workspace team members and are never sent to the external customer.",
    relatedHref: "/solutions/customer-support",
    relatedLabel: "Customer Support Solutions",
  },
];
