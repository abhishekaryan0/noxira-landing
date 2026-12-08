export interface FaqItem {
  q: string;
  a: string;
}

export const FAQS: FaqItem[] = [
  {
    q: "What is Noxira?",
    a: "Noxira is a multi-tenant business communication and social messaging management platform. It brings customer conversations from supported messaging channels into one Unified Inbox with team collaboration, role-based workspaces, campaigns, and reporting.",
  },
  {
    q: "Which channels can I connect?",
    a: "Noxira supports WhatsApp Business, Facebook Messenger, Instagram, Telegram Bots (with multi-bot support), Personal Telegram Accounts (MTProto), and Website Live Chat widgets.",
  },
  {
    q: "Can I connect multiple social accounts?",
    a: "Yes. Organizations can connect multiple independent accounts per platform — such as multiple Facebook Pages, multiple Instagram professional accounts, multiple WhatsApp Business phone numbers, multiple Telegram Bots, and personal Telegram accounts.",
  },
  {
    q: "Can multiple teams use the same account?",
    a: "Yes. One connected account can be assigned to multiple teams while configuring a single default routing team for new incoming conversations.",
  },
  {
    q: "Can agents access only assigned channels?",
    a: "Yes. Agents only see channels and conversations authorized for their assigned teams, keeping unauthorized department channels hidden.",
  },
  {
    q: "Does Noxira support WhatsApp?",
    a: "Yes. Noxira supports WhatsApp Business accounts and multiple business phone numbers inside the Unified Inbox and Campaigns modules.",
  },
  {
    q: "Can I manage Facebook and Instagram messages together?",
    a: "Yes. Conversations from connected Facebook Pages and Instagram accounts appear together in the Unified Inbox with channel filters and account badges.",
  },
  {
    q: "Does Noxira provide website live chat?",
    a: "Yes. You can configure customizable Website Chat Widgets with branding, welcome and offline messages, and pre-chat visitor fields, and reply directly from the Unified Inbox.",
  },
  {
    q: "Can I manage campaigns?",
    a: "Yes. Noxira includes campaign and broadcast management with contact group segmentation, scheduling, status tracking, and delivery reporting, subject to applicable channel and provider policies.",
  },
  {
    q: "Can teams manage conversations?",
    a: "Yes. Managers and team leads can assign conversations, monitor queues, add internal notes, and configure channel routing strategies (Manual, Round Robin, or Balanced).",
  },
  {
    q: "How does subscription pricing work?",
    a: "Noxira offers transparent Monthly and Annual SaaS subscription plans (Starter, Growth, Professional, Business, and Enterprise) based on team seats, connected channels, contacts, and monthly broadcast allowances. Optional add-on packs can also be attached to your workspace.",
  },
  {
    q: "Are WhatsApp and SMS usage charges separate?",
    a: "Yes. Your SaaS platform subscription covers workspace features and seat/channel entitlements, while WhatsApp Business and SMS provider messaging charges are metered separately through your Communication Wallet.",
  },
  {
    q: "How can I contact the Noxira team?",
    a: "Use the Contact page or email sales@noxira.in to submit your requirements or reach our team directly.",
  },
];
