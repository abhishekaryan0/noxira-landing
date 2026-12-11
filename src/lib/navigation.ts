import React from "react";
import {
  Inbox,
  Radio,
  MessageSquare,
  Send,
  Zap,
  UserSquare2,
  Users,
  BarChart2,
  Building2,
  Briefcase,
  ShoppingBag,
  Headphones,
  Megaphone,
  BookOpen,
  HelpCircle,
} from "lucide-react";
import {
  WhatsAppIcon,
  InstagramIcon,
  MessengerIcon,
  TelegramIcon,
  WebsiteChatIcon,
} from "@/components/ChannelIcons";

export interface NavItem {
  title: string;
  description: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

export const PRODUCT_MENU_GROUPS: Array<{
  heading: string;
  items: NavItem[];
}> = [
  {
    heading: "Communication",
    items: [
      {
        title: "Unified Inbox",
        description: "Manage every customer conversation from one shared queue.",
        href: "/product/unified-inbox",
        icon: Inbox,
      },
      {
        title: "Social Messaging",
        description: "Connect WhatsApp, Instagram, Messenger, and Telegram accounts.",
        href: "/product/social-messaging",
        icon: Radio,
      },
      {
        title: "Website Live Chat",
        description: "Embeddable branded widget routed straight to your team inbox.",
        href: "/product/live-chat",
        icon: MessageSquare,
      },
    ],
  },
  {
    heading: "Engagement",
    items: [
      {
        title: "Broadcasts & Campaigns",
        description: "Send segmented outbound campaigns with delivery tracking.",
        href: "/product/broadcasts",
        icon: Send,
      },
      {
        title: "Automation",
        description: "Configure routing strategies, saved replies, and widget greetings.",
        href: "/product/automation",
        icon: Zap,
      },
      {
        title: "Contacts & CRM",
        description: "Centralized customer profiles, tags, groups, and chat history.",
        href: "/product/contacts",
        icon: UserSquare2,
      },
    ],
  },
  {
    heading: "Operations",
    items: [
      {
        title: "Team Management",
        description: "Role-based access, team queues, and channel permissions.",
        href: "/product/team-management",
        icon: Users,
      },
      {
        title: "Analytics & Reports",
        description: "Monitor conversation volume, team workload, and campaigns.",
        href: "/product/analytics",
        icon: BarChart2,
      },
    ],
  },
];

export const CHANNEL_MENU_ITEMS: NavItem[] = [
  {
    title: "WhatsApp Business",
    description: "Connect multiple WhatsApp Business numbers via Meta Cloud API.",
    href: "/channels/whatsapp",
    icon: WhatsAppIcon,
  },
  {
    title: "Instagram Direct",
    description: "Handle customer DMs across professional Instagram accounts.",
    href: "/channels/instagram",
    icon: InstagramIcon,
  },
  {
    title: "Facebook Messenger",
    description: "Route Page messages into team-managed Unified Inbox queues.",
    href: "/channels/facebook-messenger",
    icon: MessengerIcon,
  },
  {
    title: "Telegram (Bot & Personal)",
    description: "Connect multiple BotFather bots or personal MTProto accounts.",
    href: "/channels/telegram",
    icon: TelegramIcon,
    badge: "2 Modes",
  },
  {
    title: "Website Live Chat",
    description: "Turn website visitors into live conversations with pre-chat fields.",
    href: "/channels/website-chat",
    icon: WebsiteChatIcon,
  },
];

export const SOLUTIONS_MENU_ITEMS: NavItem[] = [
  {
    title: "Small Businesses",
    description: "Bring WhatsApp, social DMs, and web chat into one simple workspace.",
    href: "/solutions/small-business",
    icon: Building2,
  },
  {
    title: "Agencies",
    description: "Manage multi-channel client communication with isolated workspaces.",
    href: "/solutions/agencies",
    icon: Briefcase,
  },
  {
    title: "Ecommerce",
    description: "Handle order inquiries, support, and broadcasts from one inbox.",
    href: "/solutions/ecommerce",
    icon: ShoppingBag,
  },
  {
    title: "Customer Support",
    description: "Assign tickets, collaborate with internal notes, and track SLAs.",
    href: "/solutions/customer-support",
    icon: Headphones,
  },
  {
    title: "Marketing Teams",
    description: "Run segmented broadcast campaigns and track audience engagement.",
    href: "/solutions/marketing-teams",
    icon: Megaphone,
  },
  {
    title: "Sales Teams",
    description: "Route inbound leads across channels and manage follow-ups in one inbox.",
    href: "/solutions/sales-teams",
    icon: Briefcase,
  },
];

export const RESOURCES_MENU_ITEMS: NavItem[] = [
  {
    title: "Resources Hub",
    description: "Browse blog articles, setup guides, glossary terms, and FAQs.",
    href: "/resources",
    icon: BookOpen,
  },
  {
    title: "Editorial Blog",
    description: "Guides on CPaaS, omnichannel communication, and WhatsApp broadcasts.",
    href: "/resources/blog",
    icon: BookOpen,
  },
  {
    title: "Implementation Guides",
    description: "Step-by-step setup guides for channels, routing, and widgets.",
    href: "/resources/guides",
    icon: BookOpen,
  },
  {
    title: "Communication Glossary",
    description: "Definitions for CPaaS, MTProto, Bot API, and inbox workflows.",
    href: "/resources/glossary",
    icon: BookOpen,
  },
  {
    title: "Help Center & FAQ",
    description: "Answers on workspaces, billing, channel limits, and security.",
    href: "/resources/help-center",
    icon: HelpCircle,
  },
  {
    title: "Platform Comparisons",
    description: "Factual comparisons of omnichannel inbox and messaging platforms.",
    href: "/compare",
    icon: BookOpen,
  },
  {
    title: "Questions & Answers",
    description: "Direct answers to common business messaging and inbox questions.",
    href: "/questions",
    icon: HelpCircle,
  },
];
