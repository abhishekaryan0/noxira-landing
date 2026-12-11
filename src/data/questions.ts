export interface QuestionItem {
  id: string;
  question: string;
  category: string;
  directAnswer: string;
  context: string;
  links: Array<{ href: string; label: string }>;
}

export const AEO_QUESTIONS: QuestionItem[] = [
  {
    id: "what-is-an-omnichannel-inbox",
    question: "What is an omnichannel inbox?",
    category: "Unified Inbox",
    directAnswer:
      "An omnichannel inbox is a centralized workspace that brings customer messages from multiple communication channels—such as WhatsApp Business, Instagram Direct, Facebook Messenger, Telegram, and Website Live Chat—into a single shared queue for your team.",
    context:
      "Instead of switching between separate phones or browser tabs, support and sales teams view full conversation history, assign owners, add internal notes, and reply through the exact connected account the customer messaged.",
    links: [
      { href: "/product/unified-inbox", label: "Explore Unified Inbox" },
      { href: "/resources/blog/what-is-omnichannel-communication", label: "Read Omnichannel Guide" },
    ],
  },
  {
    id: "manage-multiple-whatsapp-accounts",
    question: "Can a business manage multiple WhatsApp accounts?",
    category: "WhatsApp Business",
    directAnswer:
      "Yes. Businesses can connect and manage multiple WhatsApp Business numbers inside a single Noxira workspace, with each number independently selectable for team access, routing, and broadcast campaigns.",
    context:
      "Different departments—such as Support, Sales, or regional branches—can use separate WhatsApp Business numbers while still collaborating in one Unified Inbox with role-based team permissions.",
    links: [
      { href: "/channels/whatsapp", label: "WhatsApp Business Integration" },
      { href: "/product/social-messaging", label: "Multi-Account Social Messaging" },
    ],
  },
  {
    id: "how-teams-manage-messages-together",
    question: "How can a team manage customer messages together?",
    category: "Team Collaboration",
    directAnswer:
      "Teams manage customer messages together using role-based access, conversation assignment, routing strategies (Manual, Round Robin, or Balanced Workload), internal team notes, and saved replies.",
    context:
      "In Noxira, Client Owners can organize functional teams, grant specific channel access to each team, and allow agents to collaborate privately on a thread using internal notes before sending a verified external reply.",
    links: [
      { href: "/product/team-management", label: "Team Management & Routing" },
      { href: "/resources/blog/what-is-a-shared-team-inbox", label: "Shared Team Inbox Guide" },
    ],
  },
  {
    id: "shared-inbox-vs-unified-inbox",
    question: "What is the difference between a shared inbox and a unified inbox?",
    category: "Unified Inbox",
    directAnswer:
      "A shared inbox lets multiple team members collaborate on messages from one channel (like a single email address or WhatsApp number), whereas a unified inbox combines multiple distinct communication channels and accounts into one workspace.",
    context:
      "Noxira provides both: multi-agent collaboration with assignment and internal notes, combined with multi-channel unification across WhatsApp, Instagram, Messenger, Telegram, and Website Live Chat.",
    links: [
      { href: "/compare/shared-inbox-software-comparison", label: "Shared Inbox Comparison" },
      { href: "/product/unified-inbox", label: "Unified Inbox Overview" },
    ],
  },
  {
    id: "how-businesses-organize-contacts",
    question: "How do businesses organize customer contacts?",
    category: "Contacts & CRM",
    directAnswer:
      "Businesses organize customer contacts by storing unified contact profiles with phone numbers, email addresses, tags, and segmented contact groups linked directly to conversation history.",
    context:
      "Structured tags and contact groups make it easy for agents to understand customer context during support chats and for marketing teams to target relevant broadcast audiences.",
    links: [
      { href: "/product/contacts", label: "Contacts & CRM" },
      { href: "/resources/blog/how-whatsapp-business-broadcasts-work", label: "Segmented Broadcast Guide" },
    ],
  },
  {
    id: "what-is-a-broadcast-campaign",
    question: "What is a broadcast campaign?",
    category: "Broadcasts",
    directAnswer:
      "A broadcast campaign is a targeted outbound message sent from connected business messaging accounts to a selected segment of opted-in contacts or contact groups at once.",
    context:
      "In Noxira, you select the exact connected channel accounts, filter your target audience by group or tag, preview the message per channel, and send immediately or schedule for later while tracking delivery.",
    links: [
      { href: "/product/broadcasts", label: "Broadcast Campaigns" },
      { href: "/compare/whatsapp-and-social-messaging-management-software", label: "Broadcast Software Guide" },
    ],
  },
  {
    id: "manage-instagram-and-facebook-together",
    question: "Can businesses manage Instagram and Facebook messages in one workspace?",
    category: "Social Messaging",
    directAnswer:
      "Yes. Noxira connects both Instagram Direct professional accounts and Facebook Messenger Pages into the same Unified Inbox so agents can reply to both without switching apps.",
    context:
      "Each connected Page or Instagram account maintains its own connection status, team access permissions, and conversation attribution.",
    links: [
      { href: "/channels/instagram", label: "Instagram Direct" },
      { href: "/channels/facebook-messenger", label: "Facebook Messenger" },
    ],
  },
  {
    id: "telegram-bot-vs-personal-account",
    question: "How do Telegram Bot and Telegram Personal Account connections work in Noxira?",
    category: "Telegram",
    directAnswer:
      "Noxira supports both Telegram Bot connections (via BotFather token and webhook) and Telegram Personal Account connections (via authenticated MTProto session), managed separately under your subscription plan.",
    context:
      "Bots are ideal for structured support queues and subscriber updates, while Personal Accounts allow businesses to manage direct personal Telegram conversations inside the same team inbox.",
    links: [
      { href: "/channels/telegram", label: "Telegram Integration Details" },
      { href: "/pricing", label: "View Plan Allowances" },
    ],
  },
];
