import type { ExplorerTabId } from "@/components/product-explorer/ProductExplorer";

export interface SolutionPageSpec {
  slug: string;
  segment: string;
  headline: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  challenges: string[];
  howNoxiraHelps: Array<{ title: string; detail: string }>;
  workflowExample: Array<{ step: string; detail: string }>;
  relevantLinks: Array<{ label: string; href: string }>;
  previewTab: ExplorerTabId;
}

export const SOLUTION_PAGES: Record<string, SolutionPageSpec> = {
  "small-business": {
    slug: "small-business",
    segment: "Small Businesses",
    headline: "One Shared Workspace Instead of Five Open Messaging Apps.",
    description:
      "Stop juggling personal phones and separate social tabs. Connect WhatsApp, Instagram, Messenger, Telegram, and Website Chat into one organized inbox.",
    seoTitle: "Noxira for Small Businesses — Unified Customer Messaging",
    seoDescription:
      "Consolidate WhatsApp, Instagram, Messenger, Telegram, and Website Live Chat into one affordable workspace for small teams.",
    challenges: [
      "Customer inquiries split across WhatsApp phones, Instagram DMs, and website forms",
      "No clear ownership when multiple staff members check the same account",
      "Lost customer context when switching devices or team shifts",
    ],
    howNoxiraHelps: [
      {
        title: "Single Unified Inbox",
        detail: "Read and reply to WhatsApp, Instagram, Messenger, Telegram, and Website Chat from one screen.",
      },
      {
        title: "Saved Replies & Tags",
        detail: "Answer common pricing, booking, or order questions consistently with reusable shortcuts.",
      },
      {
        title: "Shared Contact Directory",
        detail: "Keep customer contact details and past conversation notes accessible to your team.",
      },
    ],
    workflowExample: [
      { step: "Connect your channels", detail: "Link your WhatsApp number, Instagram handle, and Telegram account." },
      { step: "Enable Website Chat", detail: "Add the branded Noxira chat widget to your site in minutes." },
      { step: "Track open & resolved chats", detail: "Use Open, Unread, and Resolved statuses so no customer is forgotten." },
    ],
    relevantLinks: [
      { label: "Unified Inbox", href: "/product/unified-inbox" },
      { label: "Website Live Chat", href: "/product/live-chat" },
      { label: "Contacts & CRM", href: "/product/contacts" },
    ],
    previewTab: "inbox",
  },
  agencies: {
    slug: "agencies",
    segment: "Agencies",
    headline: "Structured Multi-Account Operations With Isolated Workspaces.",
    description:
      "Connect multiple brand accounts per platform, configure team-based channel access, and keep every workspace cleanly separated.",
    seoTitle: "Noxira for Agencies — Multi-Account & Workspace Isolation",
    seoDescription:
      "Manage multiple brand social accounts, WhatsApp numbers, and Telegram bots with strict workspace and team permissions.",
    challenges: [
      "Sharing social media logins across account managers creates security risks",
      "Brand channels getting mixed together without clear team access boundaries",
      "Difficulty tracking workload across multiple client-facing agents",
    ],
    howNoxiraHelps: [
      {
        title: "Multi-Account Channel Registry",
        detail: "Connect multiple Facebook Pages, Instagram accounts, WhatsApp numbers, and Telegram Bots.",
      },
      {
        title: "Granular Team Channel Access",
        detail: "Assign specific teams to specific channels so agents only see authorized brands.",
      },
      {
        title: "Encrypted Credentials",
        detail: "Bot tokens, MTProto sessions, and channel secrets stay encrypted on the backend.",
      },
    ],
    workflowExample: [
      { step: "Connect brand accounts", detail: "Register each brand's WhatsApp, Instagram, Messenger, or Telegram Bot." },
      { step: "Assign dedicated teams", detail: "Map each channel connection to the responsible account team." },
      { step: "Monitor team activity", detail: "Review active chats and channel distribution from Analytics & Reports." },
    ],
    relevantLinks: [
      { label: "Social Messaging", href: "/product/social-messaging" },
      { label: "Team Management", href: "/product/team-management" },
      { label: "Telegram Integration", href: "/channels/telegram" },
    ],
    previewTab: "channels",
  },
  ecommerce: {
    slug: "ecommerce",
    segment: "Ecommerce",
    headline: "Turn Product Questions and Order Updates Into Repeat Customers.",
    description:
      "Handle pre-purchase website chats, Instagram DMs, WhatsApp inquiries, and segmented broadcast updates from one connected workspace.",
    seoTitle: "Noxira for Ecommerce — Customer Support & Broadcasts",
    seoDescription:
      "Manage pre-sale website chat, social DMs, order support queues, and segmented customer broadcasts in Noxira.",
    challenges: [
      "Shoppers asking sizing or delivery questions across Instagram, WhatsApp, and live chat",
      "Slow handoffs between pre-sales inquiries and post-order support",
      "Disconnected customer lists making targeted updates manual and error-prone",
    ],
    howNoxiraHelps: [
      {
        title: "Website Chat + Social Inbox",
        detail: "Capture live storefront questions and social DMs in one prioritized queue.",
      },
      {
        title: "Order & Inquiry Tagging",
        detail: "Label conversations with Urgent, Order Inquiry, or VIP Client for clear triage.",
      },
      {
        title: "Segmented Broadcasts",
        detail: "Organize customer contact groups and schedule targeted product or restock announcements.",
      },
    ],
    workflowExample: [
      { step: "Capture storefront questions", detail: "Visitors chat through your branded Website Live Chat widget." },
      { step: "Route to sales or support", detail: "Balanced or Round Robin routing assigns inquiries to available agents." },
      { step: "Follow up with segments", detail: "Tag opted-in contacts and run scheduled campaigns in Broadcasts." },
    ],
    relevantLinks: [
      { label: "Website Live Chat", href: "/product/live-chat" },
      { label: "Broadcasts & Campaigns", href: "/product/broadcasts" },
      { label: "Unified Inbox", href: "/product/unified-inbox" },
    ],
    previewTab: "website-chat",
  },
  "customer-support": {
    slug: "customer-support",
    segment: "Customer Support",
    headline: "Faster Triage, Clear Ownership, and Team Context on Every Thread.",
    description:
      "Give support managers and agents structured queues, assignment history, internal notes, and saved replies across every channel.",
    seoTitle: "Noxira for Customer Support Teams",
    seoDescription:
      "Route customer tickets automatically, collaborate with internal notes, and manage SLAs across WhatsApp, social, and web chat.",
    challenges: [
      "Agents colliding on the same customer conversation or missing unassigned chats",
      "No private space on a conversation to ask a teammate before replying",
      "Inconsistent replies when handling repetitive troubleshooting questions",
    ],
    howNoxiraHelps: [
      {
        title: "Automated Queue Routing",
        detail: "Use Round Robin or Balanced Workload routing per channel to distribute tickets fairly.",
      },
      {
        title: "Private Internal Notes",
        detail: "Collaborate inside the conversation timeline without exposing notes to the customer.",
      },
      {
        title: "Role-Based Oversight",
        detail: "Managers monitor team queues while agents focus strictly on their authorized channels.",
      },
    ],
    workflowExample: [
      { step: "Auto-route incoming threads", detail: "New messages enter the default support team queue." },
      { step: "Collaborate privately", detail: "Escalate or leave an internal note for billing or technical teams." },
      { step: "Resolve & track", detail: "Mark threads Resolved and review volume trends in Reports & Analytics." },
    ],
    relevantLinks: [
      { label: "Team Management", href: "/product/team-management" },
      { label: "Automation", href: "/product/automation" },
      { label: "Analytics & Reports", href: "/product/analytics" },
    ],
    previewTab: "team",
  },
  "marketing-teams": {
    slug: "marketing-teams",
    segment: "Marketing Teams",
    headline: "Organize Audiences, Launch Campaigns, and Handle Replies in One Place.",
    description:
      "Segment contacts into groups, schedule multi-channel campaigns, and route campaign replies straight to your team inbox.",
    seoTitle: "Noxira for Marketing Teams — Broadcasts & Audience Engagement",
    seoDescription:
      "Segment customer contact groups, schedule outbound campaigns, and convert campaign replies into live conversations.",
    challenges: [
      "Campaign tools separated from the inbox where customers actually reply",
      "Manual CSV juggling without respect for opt-in consent or DND preferences",
      "Lack of visibility into campaign execution states and recipient counts",
    ],
    howNoxiraHelps: [
      {
        title: "Contact Groups & Consent Flags",
        detail: "Segment contacts by tags and respect SMS/WhatsApp consent and DND status.",
      },
      {
        title: "Campaign Builder & Scheduling",
        detail: "Compose campaigns, select audience groups, and schedule launches with status tracking.",
      },
      {
        title: "Seamless Reply Handoff",
        detail: "Customer responses flow straight into Unified Inbox for immediate sales or support follow-up.",
      },
    ],
    workflowExample: [
      { step: "Build audience segments", detail: "Group contacts by interest, tier, or past channel interaction." },
      { step: "Schedule your campaign", detail: "Configure content and launch timing inside Broadcasts." },
      { step: "Manage live replies", detail: "Sales or marketing agents respond to interested leads in Unified Inbox." },
    ],
    relevantLinks: [
      { label: "Broadcasts & Campaigns", href: "/product/broadcasts" },
      { label: "Contacts & CRM", href: "/product/contacts" },
      { label: "Analytics & Reports", href: "/product/analytics" },
    ],
    previewTab: "broadcast",
  },
};
