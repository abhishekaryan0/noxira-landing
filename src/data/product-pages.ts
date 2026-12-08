import type { ExplorerTabId } from "@/components/product-explorer/ProductExplorer";

export interface ProductPageSpec {
  slug: string;
  eyebrow: string;
  title: string;
  headline: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  demoTab: ExplorerTabId;
  demoCaption: string;
  highlights: Array<{ title: string; detail: string }>;
  workflow: Array<{ step: string; title: string; detail: string }>;
  controls: string[];
  faqs: Array<{ question: string; answer: string }>;
  relatedLinks: Array<{ label: string; href: string }>;
}

export const PRODUCT_PAGES: Record<string, ProductPageSpec> = {
  "unified-inbox": {
    slug: "unified-inbox",
    eyebrow: "Unified Inbox",
    title: "Unified Inbox",
    headline: "Every Conversation, Finally in Sync.",
    description:
      "Bring WhatsApp, Instagram Direct, Facebook Messenger, Telegram (Bot and Personal Account), and Website Live Chat into one structured team queue.",
    seoTitle: "Omnichannel Inbox Software — Unified Customer Conversations",
    seoDescription:
      "Manage WhatsApp, Instagram, Facebook Messenger, Telegram, and Website Live Chat conversations in one omnichannel inbox software with assignments, internal notes, and saved replies.",
    keywords: [
      "omnichannel inbox software",
      "unified inbox software",
      "shared team inbox",
      "omnichannel customer conversations",
    ],
    demoTab: "inbox",
    demoCaption: "Interactive Unified Inbox preview using isolated sample conversations.",
    highlights: [
      {
        title: "Channel-Aware Conversations",
        detail: "Filter by platform or connected account, with clear badges showing the originating channel.",
      },
      {
        title: "Agent Assignment & Statuses",
        detail: "Route threads to specific agents or teams and track Open, Unread, and Resolved states.",
      },
      {
        title: "Internal Team Notes",
        detail: "Leave private context on customer threads that stays invisible to external contacts.",
      },
      {
        title: "Saved Replies & Tags",
        detail: "Insert pre-approved responses and organize conversations with custom labels.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Customer message arrives",
        detail: "Incoming messages from WhatsApp, Messenger, Instagram, Telegram, or Live Chat enter the workspace.",
      },
      {
        step: "02",
        title: "Team routing applies",
        detail: "Noxira routes the conversation to the configured default team using Manual, Round Robin, or Balanced rules.",
      },
      {
        step: "03",
        title: "Agents collaborate & reply",
        detail: "Authorized team members inspect contact context, add internal notes, and reply through the originating channel.",
      },
    ],
    controls: [
      "Replies always dispatch through the exact originating channel account or bot",
      "PostgreSQL-backed message persistence with status tracking and retry support",
      "Team-scoped visibility ensures agents only access authorized channels",
    ],
    faqs: [
      {
        question: "Which channels appear inside Noxira's Unified Inbox?",
        answer:
          "WhatsApp Business, Instagram Direct, Facebook Messenger, Telegram (both Personal MTProto accounts and Bot API bots), and Website Live Chat all flow into the same 3-panel Unified Inbox.",
      },
      {
        question: "Can agents collaborate without sending notes to customers?",
        answer:
          "Yes. Agents can switch between Reply and Internal Note in the composer to leave private context for teammates inside any conversation thread.",
      },
    ],
    relatedLinks: [
      { label: "Omnichannel Communication", href: "/omnichannel-communication" },
      { label: "Team Management", href: "/product/team-management" },
      { label: "WhatsApp Business", href: "/channels/whatsapp" },
      { label: "Telegram Integration", href: "/channels/telegram" },
    ],
  },
  "social-messaging": {
    slug: "social-messaging",
    eyebrow: "Social Messaging",
    title: "Social Messaging",
    headline: "Connect Multiple Accounts Across Every Platform.",
    description:
      "Manage multiple WhatsApp Business numbers, Facebook Pages, Instagram accounts, Telegram Bots, and personal Telegram accounts from one control plane.",
    seoTitle: "Social Messaging Management Platform — Multi-Account Channels",
    seoDescription:
      "Connect and manage multiple WhatsApp, Facebook Messenger, Instagram Direct, and Telegram accounts in one social messaging management platform with team permissions.",
    keywords: [
      "social messaging management platform",
      "multi-account social inbox",
      "WhatsApp and Instagram management",
      "Telegram multi-bot management",
    ],
    demoTab: "channels",
    demoCaption: "Illustrative multi-account channel configuration preview.",
    highlights: [
      {
        title: "Multi-Account Support",
        detail: "Connect multiple accounts per platform for separate brands, stores, or support queues.",
      },
      {
        title: "Telegram Personal & Bot Modes",
        detail: "Connect BotFather bots with dedicated HTTPS webhooks alongside MTProto personal accounts.",
      },
      {
        title: "Encrypted Credential Storage",
        detail: "Tokens, webhook secrets, and MTProto sessions are encrypted at rest and never exposed in frontend APIs.",
      },
      {
        title: "Historical Data Preservation",
        detail: "Disconnecting an account stops new updates while preserving historical conversations and reports.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Authorize channel",
        detail: "Connect a channel through its dedicated setup flow (WABA, Graph API, BotFather token, or MTProto).",
      },
      {
        step: "02",
        title: "Assign teams & default queue",
        detail: "Grant access to one or more teams and pick a default routing team per connected account.",
      },
      {
        step: "03",
        title: "Monitor webhook & sync health",
        detail: "Verify connection status, pending updates, and last sync timestamps directly from Channels.",
      },
    ],
    controls: [
      "Per-workspace isolation and duplicate account conflict prevention",
      "Plan-based channel limits enforced cleanly on the backend",
      "Independent webhook secrets and per-connection identifiers for Telegram Bots",
    ],
    faqs: [
      {
        question: "Can we connect multiple accounts on the same social platform?",
        answer:
          "Yes. Subject to your plan's channel limits, you can connect multiple WhatsApp numbers, Facebook Pages, Instagram Business accounts, and Telegram Bots in one workspace.",
      },
      {
        question: "Are channel credentials shared with support agents?",
        answer:
          "No. Channel tokens and sessions stay encrypted on the backend while agents work inside the Unified Inbox via role-based permissions.",
      },
    ],
    relatedLinks: [
      { label: "WhatsApp Business", href: "/channels/whatsapp" },
      { label: "Instagram Direct", href: "/channels/instagram" },
      { label: "Facebook Messenger", href: "/channels/facebook-messenger" },
      { label: "Telegram", href: "/channels/telegram" },
    ],
  },
  "team-management": {
    slug: "team-management",
    eyebrow: "Team Management",
    title: "Team Management",
    headline: "Your Team. One Connected Conversation.",
    description:
      "Organize agents and managers into teams with role-based permissions, invitation workflows, and granular channel access controls.",
    seoTitle: "Team Inbox Management Software & Role-Based Permissions",
    seoDescription:
      "Organize workspace teams, agents, managers, invitations, and per-channel access permissions in Noxira's team inbox management software.",
    keywords: [
      "team inbox management software",
      "omnichannel team inbox",
      "multi-agent messaging platform",
      "team communication management",
    ],
    demoTab: "team",
    demoCaption: "Interactive Team Management & channel access preview (sample data).",
    highlights: [
      {
        title: "Structured Workspace Roles",
        detail: "Separate Client Owners, Managers, and Agents with clear operational boundaries.",
      },
      {
        title: "Channel-Level Team Access",
        detail: "Restrict which teams can view and reply to specific WhatsApp, social, or Telegram accounts.",
      },
      {
        title: "Email Invitation Flow",
        detail: "Invite new team members with scoped roles and track pending or accepted invitations.",
      },
      {
        title: "Workload Visibility",
        detail: "Monitor active chat counts across agents when configuring Balanced or Round Robin assignment.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Create functional teams",
        detail: "Set up dedicated teams such as Sales, Customer Support, or Regional Operations.",
      },
      {
        step: "02",
        title: "Invite members & assign roles",
        detail: "Send team invitations with role permissions tailored to each member's responsibilities.",
      },
      {
        step: "03",
        title: "Map channels to teams",
        detail: "Authorize teams on connected channels so agents only see relevant queues.",
      },
    ],
    controls: [
      "Agents cannot view unauthorized workspace channels or billing settings",
      "Removing team access preserves historical conversations cleanly",
      "Workspace isolation enforced across every API endpoint",
    ],
    faqs: [
      {
        question: "What workspace roles are available in Noxira?",
        answer:
          "Noxira supports Client Owner, Manager, and Agent roles, allowing Owners to control billing and channels, Managers to oversee queues and analytics, and Agents to focus on assigned team threads.",
      },
      {
        question: "What happens to chat history if a team's channel access changes?",
        answer:
          "Removing or updating team channel access restricts future visibility cleanly without deleting historical conversation records.",
      },
    ],
    relatedLinks: [
      { label: "Unified Inbox", href: "/product/unified-inbox" },
      { label: "Automation", href: "/product/automation" },
      { label: "Customer Support Solutions", href: "/solutions/customer-support" },
    ],
  },
  contacts: {
    slug: "contacts",
    eyebrow: "Contacts & CRM",
    title: "Contacts & CRM",
    headline: "Know the Customer Behind Every Conversation.",
    description:
      "Maintain a centralized directory of customer profiles, contact groups, tags, opt-in preferences, and linked conversation context.",
    seoTitle: "Customer Contact Management — Profiles, Tags & Segmentation",
    seoDescription:
      "Organize customer contacts, groups, tags, and opt-in preferences across your omnichannel workspace with Noxira customer contact management.",
    keywords: [
      "customer contact management",
      "omnichannel contact profiles",
      "customer segmentation software",
      "WhatsApp contact groups",
    ],
    demoTab: "contacts",
    demoCaption: "Interactive Contacts & CRM directory preview (sample data).",
    highlights: [
      {
        title: "Unified Contact Profiles",
        detail: "Store customer name, phone number, email, tags, and group membership in one record.",
      },
      {
        title: "Audience Groups",
        detail: "Segment contacts into custom groups for targeted broadcast campaigns and support workflows.",
      },
      {
        title: "Consent & DND Tracking",
        detail: "Respect SMS/WhatsApp consent flags and Do-Not-Disturb indicators across outbound tools.",
      },
      {
        title: "Fast Search & Filtering",
        detail: "Locate customers quickly by name, identifier, phone, group, or tag.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Capture or import contacts",
        detail: "Contacts are created from incoming conversations or added directly to your workspace directory.",
      },
      {
        step: "02",
        title: "Organize with groups & tags",
        detail: "Assign contacts to audience groups and tag them based on inquiries or account tier.",
      },
      {
        step: "03",
        title: "Use context in Inbox & Campaigns",
        detail: "View contact metadata beside live chats or target specific groups in Broadcasts.",
      },
    ],
    controls: [
      "Tenant-isolated contact lists scoped strictly to each workspace",
      "DND and channel consent flags respected during campaign preparation",
      "Searchable across Inbox and Contact Directory",
    ],
    faqs: [
      {
        question: "How does Noxira link contacts across conversations?",
        answer:
          "Customer profiles store phone numbers, social channel identifiers, tags, group memberships, and full conversation history so agents always have context in the Unified Inbox.",
      },
      {
        question: "Can contacts be grouped for targeted broadcasts?",
        answer:
          "Yes. You can organize contacts into segmented groups while tracking channel consent and DND preferences.",
      },
    ],
    relatedLinks: [
      { label: "Broadcasts & Campaigns", href: "/product/broadcasts" },
      { label: "Unified Inbox", href: "/product/unified-inbox" },
      { label: "Marketing Teams", href: "/solutions/marketing-teams" },
    ],
  },
  broadcasts: {
    slug: "broadcasts",
    eyebrow: "Broadcasts & Campaigns",
    title: "Broadcasts & Campaigns",
    headline: "Reach More Customers. Without Losing the Personal Touch.",
    description:
      "Create, schedule, and monitor outbound messaging campaigns to segmented contact groups with clear status tracking.",
    seoTitle: "Business Broadcast Platform — Segmented Campaigns & Messaging",
    seoDescription:
      "Build and schedule targeted WhatsApp and messaging campaigns to opted-in contact groups with live status tracking in Noxira's business broadcast platform.",
    keywords: [
      "business broadcast platform",
      "WhatsApp broadcast platform",
      "messaging campaign management",
      "WhatsApp campaign management",
    ],
    demoTab: "broadcast",
    demoCaption: "Interactive Broadcast & Campaign builder preview (sample data).",
    highlights: [
      {
        title: "Audience Group Targeting",
        detail: "Select saved contact groups so messages only reach relevant segments.",
      },
      {
        title: "Structured Composer & Templates",
        detail: "Prepare campaign content using approved message structures and media options.",
      },
      {
        title: "Scheduled & Immediate Runs",
        detail: "Send campaigns immediately or schedule them for a planned launch window.",
      },
      {
        title: "Campaign Status Monitoring",
        detail: "Track Draft, Scheduled, Sending, Completed, Paused, and Failed states.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Choose audience group",
        detail: "Pick the contact group and channel for your outbound announcement or update.",
      },
      {
        step: "02",
        title: "Compose & schedule",
        detail: "Write your message, attach approved templates or media, and pick immediate or scheduled dispatch.",
      },
      {
        step: "03",
        title: "Review campaign metrics",
        detail: "Monitor recipient totals, delivered/failed counts, and campaign timeline events.",
      },
    ],
    controls: [
      "Subject to applicable channel provider policies and plan allowances",
      "Wallet and usage metering clearly separated for metered channels",
      "Permission-gated campaign creation for authorized workspace roles",
    ],
    faqs: [
      {
        question: "How are WhatsApp broadcast usage charges handled?",
        answer:
          "Your Noxira subscription covers workspace features, seats, and channels, while metered WhatsApp Business and SMS provider charges are tracked separately via your prepaid Communication Wallet.",
      },
      {
        question: "Does Noxira enforce consent and template rules for broadcasts?",
        answer:
          "Yes. Broadcasts target segmented contact groups with consent/DND awareness and follow applicable channel provider policies and template requirements.",
      },
    ],
    relatedLinks: [
      { label: "Contacts & CRM", href: "/product/contacts" },
      { label: "WhatsApp Business", href: "/channels/whatsapp" },
      { label: "Pricing & Wallet", href: "/pricing" },
    ],
  },
  automation: {
    slug: "automation",
    eyebrow: "Automation",
    title: "Automation",
    headline: "Automate the Work Behind Every Conversation.",
    description:
      "Streamline queue distribution and first-response workflows with configurable channel routing strategies, saved replies, and widget greetings.",
    seoTitle: "Customer Communication Automation — Routing & Response Workflows",
    seoDescription:
      "Automate conversation assignment with Manual, Round Robin, and Balanced Workload routing alongside saved replies and chat widget greetings.",
    keywords: [
      "customer communication automation",
      "messaging automation platform",
      "conversation workflow automation",
      "conversation assignment software",
    ],
    demoTab: "automation",
    demoCaption: "Interactive Automation workflow preview (sample data).",
    highlights: [
      {
        title: "Channel Routing Strategies",
        detail: "Configure Manual, Round Robin, or Balanced Workload assignment per connected channel.",
      },
      {
        title: "Default Team Queues",
        detail: "Route incoming conversations straight to the designated team without manual triage.",
      },
      {
        title: "Widget Welcome & Offline Messages",
        detail: "Automatically greet website visitors or display offline guidance outside business hours.",
      },
      {
        title: "Shortcut Saved Replies",
        detail: "Trigger reusable answer templates inside the Unified Inbox composer using shortcuts.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Trigger",
        detail: "A new customer conversation arrives on a connected channel or website widget.",
      },
      {
        step: "02",
        title: "Condition",
        detail: "Noxira checks the channel's default routing team and online agent availability.",
      },
      {
        step: "03",
        title: "Action",
        detail: "The thread is assigned via Round Robin or Balanced Workload and logged in assignment history.",
      },
    ],
    controls: [
      "Full conversation assignment audit trail stored per thread",
      "Team leads can override or reassign conversations at any time",
      "Deterministic routing rules without opaque black-box behavior",
    ],
    faqs: [
      {
        question: "What automation capabilities are built into Noxira?",
        answer:
          "Noxira provides deterministic channel-to-team routing (Manual, Round Robin, Balanced Workload), reusable Saved Replies inside the Unified Inbox, and automated welcome/offline messages for Website Live Chat widgets.",
      },
      {
        question: "Can managers override automated conversation assignments?",
        answer:
          "Yes. Team leads and managers can reassign any conversation thread manually at any time inside the Unified Inbox.",
      },
    ],
    relatedLinks: [
      { label: "Team Management", href: "/product/team-management" },
      { label: "Unified Inbox", href: "/product/unified-inbox" },
      { label: "Website Live Chat", href: "/product/live-chat" },
    ],
  },
  "live-chat": {
    slug: "live-chat",
    eyebrow: "Website Live Chat",
    title: "Website Live Chat",
    headline: "Turn Website Visitors Into Conversations.",
    description:
      "Deploy a customizable website chat widget with your brand colors, pre-chat visitor fields, and direct Unified Inbox routing.",
    seoTitle: "Website Live Chat Software — Branded Embeddable Chat Widget",
    seoDescription:
      "Embed a branded website live chat software widget with pre-chat fields and handle visitor conversations inside Noxira's Unified Inbox.",
    keywords: [
      "website live chat software",
      "website live chat widget",
      "embeddable business chat widget",
      "omnichannel live chat",
    ],
    demoTab: "website-chat",
    demoCaption: "Interactive Website Live Chat widget preview (sample data).",
    highlights: [
      {
        title: "Brandable Widget Appearance",
        detail: "Customize primary colors, header title, welcome message, and offline message.",
      },
      {
        title: "Pre-Chat Visitor Fields",
        detail: "Collect visitor name, email, or inquiry topic before starting a live session.",
      },
      {
        title: "Real-Time Inbox Sync",
        detail: "Visitor messages flow straight into Unified Inbox with instant agent replies.",
      },
      {
        title: "Lightweight Embed Script",
        detail: "Add one embed snippet to your site with domain-scoped widget configuration.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Configure widget",
        detail: "Set widget branding, greeting text, and assigned team inside Noxira.",
      },
      {
        step: "02",
        title: "Embed on your website",
        detail: "Paste the generated script tag onto your marketing site or web app.",
      },
      {
        step: "03",
        title: "Reply from Unified Inbox",
        detail: "Agents answer live website visitors in the same workspace as WhatsApp and social channels.",
      },
    ],
    controls: [
      "Isolated widget sessions scoped to your workspace",
      "Domain configuration and team routing per widget",
      "Conversations preserved alongside social messaging history",
    ],
    faqs: [
      {
        question: "Can we customize the appearance and pre-chat fields of the live chat widget?",
        answer:
          "Yes. You can configure widget colors, title, welcome and offline greetings, allowed domains, and pre-chat visitor fields per widget.",
      },
      {
        question: "Where do website visitors' messages get answered?",
        answer:
          "Every widget message enters your Unified Inbox alongside WhatsApp, Instagram, Messenger, and Telegram threads.",
      },
    ],
    relatedLinks: [
      { label: "Website Chat Channel", href: "/channels/website-chat" },
      { label: "Unified Inbox", href: "/product/unified-inbox" },
      { label: "Solutions for Ecommerce", href: "/solutions/ecommerce" },
    ],
  },
  analytics: {
    slug: "analytics",
    eyebrow: "Analytics & Reports",
    title: "Analytics & Reports",
    headline: "Understand Every Conversation. Improve Every Interaction.",
    description:
      "Monitor conversation volume, channel distribution, campaign activity, and team workload using real workspace database aggregations.",
    seoTitle: "Messaging Analytics Software — Conversation & Team Reports",
    seoDescription:
      "Track conversation volume, channel activity, campaign metrics, and team workload in Noxira's messaging analytics software.",
    keywords: [
      "messaging analytics software",
      "customer communication analytics",
      "team inbox reporting",
      "campaign delivery reports",
    ],
    demoTab: "analytics",
    demoCaption: "Illustrative Analytics dashboard preview using sample data.",
    highlights: [
      {
        title: "Conversation Volume Breakdown",
        detail: "Track open, unread, and resolved conversations across your connected channels.",
      },
      {
        title: "Channel Activity Comparison",
        detail: "See how customer inquiries distribute across WhatsApp, Instagram, Messenger, Telegram, and Live Chat.",
      },
      {
        title: "Team Workload Visibility",
        detail: "Review active chat distribution across teams and individual agents.",
      },
      {
        title: "Campaign Reporting",
        detail: "Inspect sent, delivered, and failed counts for executed broadcast campaigns.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Database-backed aggregation",
        detail: "Metrics are computed directly from persisted conversations, messages, and campaigns.",
      },
      {
        step: "02",
        title: "Filter by channel & period",
        detail: "Compare operational activity across platforms and date ranges.",
      },
      {
        step: "03",
        title: "Refine team capacity",
        detail: "Adjust routing strategies or team channel assignments based on queue demand.",
      },
    ],
    controls: [
      "Strict tenant isolation ensures reporting only reflects your workspace",
      "Superadmin platform metrics kept completely separate from client views",
      "No synthetic or fabricated metrics in production reports",
    ],
    faqs: [
      {
        question: "What metrics can managers inspect in Analytics & Reports?",
        answer:
          "Managers and Owners can review conversation volume across channels, open versus resolved threads, team workload distribution, and broadcast campaign execution metrics.",
      },
      {
        question: "Are analytics isolated per workspace?",
        answer:
          "Yes. All reporting is strictly scoped to your tenant workspace.",
      },
    ],
    relatedLinks: [
      { label: "Unified Inbox", href: "/product/unified-inbox" },
      { label: "Broadcasts & Campaigns", href: "/product/broadcasts" },
      { label: "Team Management", href: "/product/team-management" },
    ],
  },
};
