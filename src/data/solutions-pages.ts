import type { ExplorerTabId } from "@/components/product-explorer/ProductExplorer";

export interface SolutionPageSpec {
  slug: string;
  segment: string;
  headline: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  challenges: string[];
  howNoxiraHelps: Array<{ title: string; detail: string }>;
  workflowExample: Array<{ step: string; detail: string }>;
  relevantLinks: Array<{ label: string; href: string }>;
  faqs: Array<{ question: string; answer: string }>;
  previewTab: ExplorerTabId;
}

export const SOLUTION_PAGES: Record<string, SolutionPageSpec> = {
  "small-business": {
    slug: "small-business",
    segment: "Small Businesses",
    headline: "One Shared Workspace Instead of Five Open Messaging Apps.",
    description:
      "Stop juggling personal phones and separate social tabs. Connect WhatsApp, Instagram, Messenger, Telegram, and Website Chat into one organized inbox.",
    seoTitle: "CPaaS & Omnichannel Messaging for Small Businesses",
    seoDescription:
      "Consolidate WhatsApp, Instagram, Messenger, Telegram, and Website Live Chat into one affordable business communication workspace for small teams.",
    keywords: [
      "CPaaS for small businesses",
      "small business messaging software",
      "omnichannel inbox for small business",
      "WhatsApp team inbox",
    ],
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
    faqs: [
      {
        question: "How quickly can a small business connect WhatsApp and Instagram in Noxira?",
        answer:
          "You can connect supported channels directly from the Channels section in your workspace, assign team members, and start handling messages in the Unified Inbox without switching apps.",
      },
      {
        question: "Do all staff members need full admin access to reply to customers?",
        answer:
          "No. Noxira uses role-based permissions (Owner, Manager, Agent) so agents only see conversations on the channels and teams assigned to them.",
      },
    ],
    previewTab: "inbox",
  },
  agencies: {
    slug: "agencies",
    segment: "Agencies",
    headline: "Structured Multi-Account Operations With Isolated Workspaces.",
    description:
      "Connect multiple brand accounts per platform, configure team-based channel access, and keep every workspace cleanly separated.",
    seoTitle: "Business Messaging Platform for Marketing Agencies",
    seoDescription:
      "Manage multiple brand social accounts, WhatsApp numbers, and Telegram bots with strict workspace isolation and team permissions.",
    keywords: [
      "business messaging platform for agencies",
      "messaging platform for marketing agencies",
      "multi-account WhatsApp management",
      "agency omnichannel inbox",
    ],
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
    faqs: [
      {
        question: "Can an agency restrict account managers to specific client channels?",
        answer:
          "Yes. Each connected WhatsApp number, Instagram account, Facebook Page, or Telegram Bot can be mapped to specific teams so agents only see authorized brands.",
      },
      {
        question: "Can we connect multiple Telegram Bots or WhatsApp numbers?",
        answer:
          "Yes. Noxira supports multi-account connections per platform according to your workspace plan's channel limits.",
      },
    ],
    previewTab: "channels",
  },
  ecommerce: {
    slug: "ecommerce",
    segment: "Ecommerce",
    headline: "Turn Product Questions and Order Updates Into Repeat Customers.",
    description:
      "Handle pre-purchase website chats, Instagram DMs, WhatsApp inquiries, and segmented broadcast updates from one connected workspace.",
    seoTitle: "Omnichannel Communication Platform for Ecommerce",
    seoDescription:
      "Manage pre-sale website chat, social DMs, order support queues, and segmented customer broadcasts in Noxira.",
    keywords: [
      "omnichannel platform for ecommerce",
      "ecommerce WhatsApp support",
      "ecommerce live chat software",
      "ecommerce broadcast messaging",
    ],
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
    faqs: [
      {
        question: "Can shoppers start a chat on our website and continue on WhatsApp?",
        answer:
          "Both Website Live Chat and WhatsApp Business conversations appear inside Noxira's Unified Inbox with shared customer profiles and tags so your team keeps full context.",
      },
      {
        question: "How do ecommerce brands run product launch broadcasts safely?",
        answer:
          "Noxira lets you segment opted-in contacts into groups, respect DND preferences, and schedule WhatsApp or supported channel campaigns with delivery tracking.",
      },
    ],
    previewTab: "website-chat",
  },
  "customer-support": {
    slug: "customer-support",
    segment: "Customer Support",
    headline: "Faster Triage, Clear Ownership, and Team Context on Every Thread.",
    description:
      "Give support managers and agents structured queues, assignment history, internal notes, and saved replies across every channel.",
    seoTitle: "Customer Support Communication Software & Shared Inbox",
    seoDescription:
      "Route customer tickets automatically, collaborate with internal notes, and manage support queues across WhatsApp, social, and web chat.",
    keywords: [
      "customer support communication software",
      "customer support inbox software",
      "conversation assignment software",
      "multi-agent messaging platform",
    ],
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
    faqs: [
      {
        question: "What conversation routing modes does Noxira support?",
        answer:
          "Noxira supports Manual Assignment, Round Robin distribution, and Balanced Workload routing (assigning to the online agent with the fewest active chats).",
      },
      {
        question: "Can support agents leave private notes that customers cannot see?",
        answer:
          "Yes. Internal Notes inside the Unified Inbox are strictly visible to workspace team members and are never sent to the customer.",
      },
    ],
    previewTab: "team",
  },
  "marketing-teams": {
    slug: "marketing-teams",
    segment: "Marketing Teams",
    headline: "Organize Audiences, Launch Campaigns, and Handle Replies in One Place.",
    description:
      "Segment contacts into groups, schedule multi-channel campaigns, and route campaign replies straight to your team inbox.",
    seoTitle: "Broadcast & Audience Engagement Software for Marketing Teams",
    seoDescription:
      "Segment customer contact groups, schedule outbound campaigns, and convert campaign replies into live conversations.",
    keywords: [
      "messaging campaign management",
      "business broadcast software",
      "WhatsApp campaign management",
      "customer engagement platform",
    ],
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
    faqs: [
      {
        question: "Where do customer replies to a broadcast campaign go?",
        answer:
          "Replies flow directly into the Unified Inbox on the originating channel so your marketing or sales team can follow up immediately.",
      },
      {
        question: "Does Noxira respect opt-out and DND flags during campaigns?",
        answer:
          "Yes. Contact profiles store channel consent and DND flags so segmented broadcasts stay aligned with customer preferences.",
      },
    ],
    previewTab: "broadcast",
  },
  "sales-teams": {
    slug: "sales-teams",
    segment: "Sales Teams",
    headline: "Capture Inbound Leads Across Channels and Follow Up Without Delay.",
    description:
      "Route WhatsApp, Instagram, Messenger, Telegram, and Website Live Chat inquiries straight to sales reps with full contact context.",
    seoTitle: "Customer Engagement Platform for Sales Teams",
    seoDescription:
      "Qualify inbound leads from WhatsApp, Instagram, and Website Live Chat, assign sales owners, and manage follow-ups from one connected workspace.",
    keywords: [
      "customer engagement platform for sales teams",
      "WhatsApp sales inbox",
      "lead conversation management",
      "omnichannel sales messaging",
    ],
    challenges: [
      "Inbound leads scattered across WhatsApp numbers, Instagram DMs, and website chat",
      "Slow lead response when inquiries sit unassigned in a shared phone or tab",
      "No centralized contact history or tag-based pipeline stage tracking",
    ],
    howNoxiraHelps: [
      {
        title: "Instant Lead Routing",
        detail: "Assign incoming inquiries automatically using Round Robin or Balanced Workload rules.",
      },
      {
        title: "Unified Contact Profiles",
        detail: "Keep phone numbers, handles, tags, and conversation history attached to every prospect.",
      },
      {
        title: "Saved Replies & Handoffs",
        detail: "Respond faster with standardized replies and hand off closed deals cleanly to support using Internal Notes.",
      },
    ],
    workflowExample: [
      { step: "Capture lead inquiry", detail: "A prospect messages via Website Live Chat, WhatsApp, or Instagram." },
      { step: "Auto-route to sales", detail: "Noxira assigns the conversation to an available sales rep." },
      { step: "Tag & follow up", detail: "Tag the contact stage and track follow-ups in the Unified Inbox." },
    ],
    relevantLinks: [
      { label: "Unified Inbox", href: "/product/unified-inbox" },
      { label: "Contacts & CRM", href: "/product/contacts" },
      { label: "Website Live Chat", href: "/product/live-chat" },
    ],
    faqs: [
      {
        question: "Can sales and support teams share the same Noxira workspace?",
        answer:
          "Yes. You can create separate Sales and Support teams, map specific channels to each team, and transfer or collaborate on threads with Internal Notes.",
      },
      {
        question: "How do sales reps track lead context across channels?",
        answer:
          "The Customer Profile panel inside the Unified Inbox displays contact details, channel identifiers, tags, and prior conversation history.",
      },
    ],
    previewTab: "inbox",
  },
};
