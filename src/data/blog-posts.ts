export type EditorialStatus = "draft" | "review" | "published";

export type BlogCluster =
  | "CPaaS"
  | "Omnichannel"
  | "WhatsApp & Broadcasts"
  | "Team Communication"
  | "Automation";

export interface BlogArticle {
  slug: string;
  title: string;
  description: string;
  cluster: BlogCluster;
  status: EditorialStatus;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  keywords: string[];
  sections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
  internalLinks: Array<{ label: string; href: string }>;
  cta: {
    heading: string;
    detail: string;
    href: string;
    label: string;
  };
}

export const BLOG_POSTS: BlogArticle[] = [
  {
    slug: "what-is-cpaas-communication-platform-as-a-service",
    title: "What Is CPaaS? Communication Platform as a Service Explained",
    description:
      "Learn what Communication Platform as a Service (CPaaS) means, how businesses use cloud communication platforms, and how Noxira fits modern omnichannel workflows.",
    cluster: "CPaaS",
    status: "published",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-08",
    readingTime: "5 min read",
    keywords: [
      "What is CPaaS",
      "Communication Platform as a Service",
      "CPaaS platform",
      "business communication platform",
    ],
    sections: [
      {
        heading: "Understanding Communication Platform as a Service (CPaaS)",
        paragraphs: [
          "Communication Platform as a Service (CPaaS) is a cloud-based model that lets businesses integrate real-time customer communication channels into their operations without building messaging infrastructure from scratch.",
          "Instead of maintaining separate webhooks, session managers, and device logins for every messaging app, a CPaaS-oriented platform centralizes connectivity, message routing, and usage governance in the cloud.",
        ],
      },
      {
        heading: "API-First CPaaS vs. Workspace-Ready Business Communication",
        paragraphs: [
          "Traditional telecom CPaaS providers focus on raw programmable APIs where engineering teams must build their own inbox interface, team routing logic, and campaign tools.",
          "Modern omnichannel business communication platforms like Noxira provide CPaaS-oriented multi-channel connectivity paired with a ready-to-use 3-panel Unified Inbox, role-based team controls, contact segmentation, and broadcast workflows.",
        ],
        bullets: [
          "Connect WhatsApp Business, Instagram Direct, Facebook Messenger, Telegram, and Website Live Chat",
          "Distribute conversations with Manual, Round Robin, or Balanced Workload routing",
          "Separate SaaS plan seats and channels from metered Communication Wallet usage",
        ],
      },
      {
        heading: "When Businesses Adopt a CPaaS-Oriented Platform",
        paragraphs: [
          "Organizations typically adopt a unified communication platform when customer conversations outgrow personal phones, when multiple team members share responsibility for replies, or when marketing and support need shared customer context.",
        ],
      },
    ],
    internalLinks: [
      { label: "Noxira CPaaS Platform", href: "/cpaas-platform" },
      { label: "Unified Inbox", href: "/product/unified-inbox" },
      { label: "Supported Channels", href: "/channels" },
    ],
    cta: {
      heading: "Explore Noxira's CPaaS & Omnichannel Workspace",
      detail: "Inspect the Unified Inbox, channel hub, and routing controls using interactive sample data.",
      href: "/product",
      label: "Open Interactive Explorer",
    },
  },
  {
    slug: "cpaas-vs-omnichannel-communication-platforms",
    title: "CPaaS vs. Omnichannel Communication Platforms: Key Differences",
    description:
      "Compare CPaaS infrastructure and omnichannel communication platforms to understand how both work together in modern customer messaging.",
    cluster: "CPaaS",
    status: "published",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-08",
    readingTime: "4 min read",
    keywords: [
      "CPaaS vs omnichannel communication",
      "omnichannel communication platform",
      "business communication software",
    ],
    sections: [
      {
        heading: "Different Layers of Business Communication",
        paragraphs: [
          "CPaaS describes the cloud communication layer that connects messaging channels and tracks metered delivery. Omnichannel communication describes the operational experience of unifying customer conversations across those channels with shared context.",
        ],
      },
      {
        heading: "Why Combining Both Matters for Teams",
        paragraphs: [
          "If a team has channel connectivity without a shared inbox, agents still juggle disconnected threads. Conversely, an inbox without multi-account channel management limits growth.",
          "Noxira combines multi-account channel connectivity, Communication Wallet metering, and an omnichannel Unified Inbox in one workspace.",
        ],
      },
    ],
    internalLinks: [
      { label: "CPaaS Platform", href: "/cpaas-platform" },
      { label: "Omnichannel Communication", href: "/omnichannel-communication" },
      { label: "Pricing", href: "/pricing" },
    ],
    cta: {
      heading: "See Omnichannel & CPaaS Workflows Together",
      detail: "Review how Noxira connects five customer channels into one team queue.",
      href: "/omnichannel-communication",
      label: "Explore Omnichannel Platform",
    },
  },
  {
    slug: "how-to-choose-a-business-communication-platform",
    title: "How to Choose a Business Communication Platform for Your Team",
    description:
      "A practical evaluation checklist covering supported channels, team permissions, routing rules, broadcast compliance, and billing clarity.",
    cluster: "CPaaS",
    status: "published",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-08",
    readingTime: "5 min read",
    keywords: [
      "how to choose a business communication platform",
      "business communication software",
      "customer communication platform",
    ],
    sections: [
      {
        heading: "1. Verify Real Channel Support & Multi-Account Isolation",
        paragraphs: [
          "Confirm that the platform supports the exact messaging channels your customers use — such as WhatsApp Business, Instagram Direct, Facebook Messenger, Telegram, and Website Live Chat — and keeps each connected account's identity isolated.",
        ],
      },
      {
        heading: "2. Check Team Permissions & Routing Flexibility",
        paragraphs: [
          "Look for role-based access (Owner, Manager, Agent) and deterministic routing strategies like Manual, Round Robin, and Balanced Workload so agents only see authorized queues.",
        ],
      },
      {
        heading: "3. Inspect Billing Transparency & Compliance",
        paragraphs: [
          "Ensure platform seat pricing is clearly separated from metered messaging usage, and confirm that broadcasts respect opt-in consent, DND flags, and official channel policies.",
        ],
      },
    ],
    internalLinks: [
      { label: "Business Messaging Platform", href: "/business-messaging" },
      { label: "Team Management", href: "/product/team-management" },
      { label: "Noxira Pricing", href: "/pricing" },
    ],
    cta: {
      heading: "Compare Noxira Plans & Workspace Limits",
      detail: "Inspect included channel slots, seat limits, and Communication Wallet structure.",
      href: "/pricing",
      label: "View Pricing",
    },
  },
  {
    slug: "what-is-omnichannel-communication",
    title: "What Is Omnichannel Communication? A Practical Guide for Businesses",
    description:
      "Understand how omnichannel communication unifies WhatsApp, social DMs, Telegram, and live chat into one customer-centric workspace.",
    cluster: "Omnichannel",
    status: "published",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-08",
    readingTime: "4 min read",
    keywords: [
      "what is omnichannel communication",
      "omnichannel customer communication",
      "unified messaging platform",
    ],
    sections: [
      {
        heading: "Connecting Channels Around the Customer",
        paragraphs: [
          "Omnichannel communication means every customer-facing channel feeds into one coordinated system where support, sales, and marketing teams share context.",
          "When a shopper asks a question on Website Live Chat and later follows up on WhatsApp, agents see the contact profile, tags, and prior notes in one place.",
        ],
      },
      {
        heading: "Core Building Blocks of Omnichannel Messaging",
        paragraphs: [
          "An effective omnichannel setup relies on four pillars: unified channel ingestion, a shared team inbox, centralized contact records, and clear team permissions.",
        ],
      },
    ],
    internalLinks: [
      { label: "Omnichannel Communication", href: "/omnichannel-communication" },
      { label: "Contacts & CRM", href: "/product/contacts" },
      { label: "Website Live Chat", href: "/channels/website-chat" },
    ],
    cta: {
      heading: "Experience Noxira's 3-Panel Unified Inbox",
      detail: "Test channel filtering, internal notes, and contact profiles in our live product preview.",
      href: "/product/unified-inbox",
      label: "Explore Unified Inbox",
    },
  },
  {
    slug: "omnichannel-vs-multichannel-messaging",
    title: "Omnichannel vs. Multichannel Messaging: What Changes for Your Team",
    description:
      "See the operational difference between running disconnected multichannel apps and unifying conversations in an omnichannel inbox.",
    cluster: "Omnichannel",
    status: "published",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-08",
    readingTime: "4 min read",
    keywords: [
      "omnichannel vs multichannel messaging",
      "multichannel messaging platform",
      "omnichannel messaging software",
    ],
    sections: [
      {
        heading: "Why Multichannel Alone Creates Operational Friction",
        paragraphs: [
          "Being active on WhatsApp, Instagram, Messenger, and Telegram without a central workspace forces agents to switch tabs, share device logins, and lose track of who replied last.",
        ],
      },
      {
        heading: "How Omnichannel Solves Ownership and Context",
        paragraphs: [
          "In an omnichannel platform like Noxira, every channel routes into one queue with explicit agent assignment, Open/Unread/Resolved states, and private Internal Notes.",
        ],
      },
    ],
    internalLinks: [
      { label: "Omnichannel Communication", href: "/omnichannel-communication" },
      { label: "Social Messaging", href: "/product/social-messaging" },
      { label: "Solutions for Small Businesses", href: "/solutions/small-business" },
    ],
    cta: {
      heading: "Unify Five Channels in One Workspace",
      detail: "See how Noxira connects WhatsApp, Instagram, Messenger, Telegram, and Website Live Chat.",
      href: "/channels",
      label: "View Supported Channels",
    },
  },
  {
    slug: "whatsapp-business-messaging-complete-guide",
    title: "WhatsApp Business Messaging: A Complete Guide for Teams",
    description:
      "Learn how businesses connect WhatsApp Business numbers to a shared team inbox, route incoming chats, and follow Meta messaging policies.",
    cluster: "WhatsApp & Broadcasts",
    status: "published",
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-08",
    readingTime: "5 min read",
    keywords: [
      "WhatsApp Business messaging platform",
      "WhatsApp team inbox",
      "WhatsApp shared inbox",
    ],
    sections: [
      {
        heading: "Moving Beyond Single-Phone WhatsApp Workflows",
        paragraphs: [
          "When multiple support or sales staff rely on one mobile phone, accountability breaks down. Connecting WhatsApp Business via Meta Cloud API into a shared workspace lets authorized agents handle threads concurrently.",
        ],
      },
      {
        heading: "Team Routing, Saved Replies & Policy Compliance",
        paragraphs: [
          "Noxira lets you map each WhatsApp Business number to specific teams using Manual, Round Robin, or Balanced routing, while respecting Meta's customer care window and template policies.",
        ],
      },
    ],
    internalLinks: [
      { label: "WhatsApp Business Channel", href: "/channels/whatsapp" },
      { label: "Broadcasts & Campaigns", href: "/product/broadcasts" },
      { label: "Implementation Guides", href: "/resources/guides" },
    ],
    cta: {
      heading: "Connect WhatsApp Business to Noxira",
      detail: "Read setup prerequisites and team routing options for WhatsApp Business.",
      href: "/channels/whatsapp",
      label: "View WhatsApp Integration",
    },
  },
  {
    slug: "how-whatsapp-business-broadcasts-work",
    title: "How WhatsApp Business Broadcasts Work With Segmented Contacts",
    description:
      "A practical overview of building contact groups, respecting opt-in and DND preferences, scheduling campaigns, and handling replies.",
    cluster: "WhatsApp & Broadcasts",
    status: "published",
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-08",
    readingTime: "4 min read",
    keywords: [
      "WhatsApp broadcast platform",
      "WhatsApp campaign management",
      "business broadcast software",
      "messaging campaign management",
    ],
    sections: [
      {
        heading: "Consent-First Audience Segmentation",
        paragraphs: [
          "Effective business broadcasts start with clean contact groups. Noxira organizes contacts with tags, group memberships, and explicit consent/DND flags so outbound campaigns target opted-in audiences only.",
        ],
      },
      {
        heading: "Scheduling & Unified Inbox Reply Handling",
        paragraphs: [
          "Once a broadcast is scheduled and sent, customer replies automatically route into your Unified Inbox where sales or support agents can respond with full campaign context.",
        ],
      },
    ],
    internalLinks: [
      { label: "Broadcasts & Campaigns", href: "/product/broadcasts" },
      { label: "Contacts & CRM", href: "/product/contacts" },
      { label: "Solutions for Marketing Teams", href: "/solutions/marketing-teams" },
    ],
    cta: {
      heading: "Explore Noxira's Broadcast Builder",
      detail: "Preview audience selection, message composition, and campaign tracking.",
      href: "/product/broadcasts",
      label: "Explore Broadcasts",
    },
  },
  {
    slug: "what-is-a-shared-team-inbox",
    title: "What Is a Shared Team Inbox and Why Multi-Agent Teams Need One",
    description:
      "Discover how a shared team inbox prevents duplicate replies, keeps private internal notes separate, and clarifies conversation ownership.",
    cluster: "Team Communication",
    status: "published",
    publishedAt: "2026-12-06",
    updatedAt: "2026-12-08",
    readingTime: "4 min read",
    keywords: [
      "shared team inbox",
      "omnichannel team inbox",
      "multi-agent messaging platform",
      "team inbox management software",
    ],
    sections: [
      {
        heading: "Replacing Guesswork With Clear Conversation States",
        paragraphs: [
          "A shared team inbox gives every incoming message a visible owner and status (Open, Unread, or Resolved). Teammates never accidentally send conflicting replies to the same customer.",
        ],
      },
      {
        heading: "Private Collaboration Inside the Thread",
        paragraphs: [
          "With Internal Notes in Noxira, support agents can tag billing or technical colleagues inside a conversation timeline without exposing internal discussions to the customer.",
        ],
      },
    ],
    internalLinks: [
      { label: "Unified Inbox", href: "/product/unified-inbox" },
      { label: "Team Management", href: "/product/team-management" },
      { label: "Solutions for Customer Support", href: "/solutions/customer-support" },
    ],
    cta: {
      heading: "See Team Queues & Role Permissions in Action",
      detail: "Explore Owner, Manager, and Agent controls in Noxira.",
      href: "/product/team-management",
      label: "Explore Team Management",
    },
  },
  {
    slug: "how-conversation-assignment-improves-customer-support",
    title: "How Conversation Assignment Improves Customer Support Workflows",
    description:
      "Compare Manual Assignment, Round Robin, and Balanced Workload routing to distribute customer inquiries fairly across support teams.",
    cluster: "Team Communication",
    status: "published",
    publishedAt: "2026-12-06",
    updatedAt: "2026-12-08",
    readingTime: "4 min read",
    keywords: [
      "conversation assignment software",
      "customer support inbox software",
      "team communication management",
    ],
    sections: [
      {
        heading: "Choosing the Right Routing Rule per Channel",
        paragraphs: [
          "Different channels need different assignment rules. High-volume support numbers benefit from Round Robin or Balanced Workload routing (assigning to the online agent with the fewest active chats), while VIP lines may use Manual Assignment.",
        ],
      },
      {
        heading: "Keeping Managers Informed Without Micromanaging",
        paragraphs: [
          "Noxira stores assignment history per conversation and surfaces workload distribution inside Analytics & Reports so managers can balance shifts cleanly.",
        ],
      },
    ],
    internalLinks: [
      { label: "Automation & Routing", href: "/product/automation" },
      { label: "Analytics & Reports", href: "/product/analytics" },
      { label: "Customer Support Solutions", href: "/solutions/customer-support" },
    ],
    cta: {
      heading: "Configure Deterministic Routing Rules",
      detail: "Inspect Manual, Round Robin, and Balanced routing inside Noxira.",
      href: "/product/automation",
      label: "Explore Automation",
    },
  },
  {
    slug: "what-is-customer-communication-automation",
    title: "What Is Customer Communication Automation? Practical Workflows That Help",
    description:
      "Learn how deterministic routing, saved replies, and website chat greetings speed up response times without losing human oversight.",
    cluster: "Automation",
    status: "published",
    publishedAt: "2026-12-07",
    updatedAt: "2026-12-08",
    readingTime: "4 min read",
    keywords: [
      "customer communication automation",
      "messaging automation platform",
      "conversation workflow automation",
    ],
    sections: [
      {
        heading: "Practical Automation Over Black-Box Complexity",
        paragraphs: [
          "Effective communication automation removes repetitive manual triage while keeping agents in full control of customer relationships.",
        ],
        bullets: [
          "Channel-to-team routing via Manual, Round Robin, or Balanced Workload rules",
          "Reusable Saved Replies for common order, pricing, and onboarding answers",
          "Automated welcome and offline messages on Website Live Chat widgets",
        ],
      },
    ],
    internalLinks: [
      { label: "Automation", href: "/product/automation" },
      { label: "Website Live Chat", href: "/product/live-chat" },
      { label: "Unified Inbox", href: "/product/unified-inbox" },
    ],
    cta: {
      heading: "Explore Noxira Automation Workflows",
      detail: "See how routing rules, saved replies, and chat widget greetings work together.",
      href: "/product/automation",
      label: "View Automation",
    },
  },
];

export function getPublishedBlogPosts(): BlogArticle[] {
  return BLOG_POSTS.filter((post) => post.status === "published");
}

export function getPublishedBlogPost(slug: string): BlogArticle | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug && post.status === "published");
}
