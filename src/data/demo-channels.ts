export type DemoPlatform = "facebook" | "instagram" | "whatsapp" | "telegram";

export interface DemoChannelAccount {
  id: string;
  platform: DemoPlatform;
  platformLabel: string;
  name: string;
  identifier: string;
  status: "Connected" | "Syncing";
  assignedTeams: string[];
  defaultRoutingTeam: string;
  routingStrategy: "Manual" | "Round Robin" | "Balanced";
  connectedDate: string;
}

export const INITIAL_DEMO_CHANNELS: DemoChannelAccount[] = [
  {
    id: "ch-fb-1",
    platform: "facebook",
    platformLabel: "Facebook Messenger",
    name: "Facebook – Noxira Store",
    identifier: "Page ID: 10849••••",
    status: "Connected",
    assignedTeams: ["Sales"],
    defaultRoutingTeam: "Sales",
    routingStrategy: "Round Robin",
    connectedDate: "14 Jan 2026",
  },
  {
    id: "ch-fb-2",
    platform: "facebook",
    platformLabel: "Facebook Messenger",
    name: "Facebook – Noxira Support",
    identifier: "Page ID: 20491••••",
    status: "Connected",
    assignedTeams: ["Customer Support"],
    defaultRoutingTeam: "Customer Support",
    routingStrategy: "Balanced",
    connectedDate: "18 Jan 2026",
  },
  {
    id: "ch-ig-1",
    platform: "instagram",
    platformLabel: "Instagram Direct",
    name: "Instagram – Noxira Official",
    identifier: "@noxira.official",
    status: "Connected",
    assignedTeams: ["Customer Support", "Sales"],
    defaultRoutingTeam: "Customer Support",
    routingStrategy: "Manual",
    connectedDate: "22 Jan 2026",
  },
  {
    id: "ch-ig-2",
    platform: "instagram",
    platformLabel: "Instagram Direct",
    name: "Instagram – Noxira Fashion",
    identifier: "@noxira.fashion",
    status: "Connected",
    assignedTeams: ["Sales"],
    defaultRoutingTeam: "Sales",
    routingStrategy: "Round Robin",
    connectedDate: "02 Feb 2026",
  },
  {
    id: "ch-wa-1",
    platform: "whatsapp",
    platformLabel: "WhatsApp Business",
    name: "WhatsApp – Sales Number",
    identifier: "+91 98XXX XX101",
    status: "Connected",
    assignedTeams: ["Sales"],
    defaultRoutingTeam: "Sales",
    routingStrategy: "Balanced",
    connectedDate: "05 Feb 2026",
  },
  {
    id: "ch-wa-2",
    platform: "whatsapp",
    platformLabel: "WhatsApp Business",
    name: "WhatsApp – Support Number",
    identifier: "+91 98XXX XX202",
    status: "Connected",
    assignedTeams: ["Customer Support"],
    defaultRoutingTeam: "Customer Support",
    routingStrategy: "Round Robin",
    connectedDate: "09 Feb 2026",
  },
  {
    id: "ch-tg-1",
    platform: "telegram",
    platformLabel: "Telegram Bot",
    name: "Telegram – Support Bot",
    identifier: "@NoxiraSupportBot",
    status: "Connected",
    assignedTeams: ["Customer Support", "Sales"],
    defaultRoutingTeam: "Customer Support",
    routingStrategy: "Balanced",
    connectedDate: "14 Feb 2026",
  },
  {
    id: "ch-tg-2",
    platform: "telegram",
    platformLabel: "Telegram Personal",
    name: "Telegram – Personal Account",
    identifier: "+91 98XXX XX410",
    status: "Connected",
    assignedTeams: ["Sales"],
    defaultRoutingTeam: "Sales",
    routingStrategy: "Manual",
    connectedDate: "07 Dec 2026",
  },
];
