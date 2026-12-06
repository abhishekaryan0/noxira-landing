export interface DemoCampaign {
  id: string;
  name: string;
  channel: "WhatsApp Business" | "SMS" | "Messenger";
  audience: string;
  audienceCount: number;
  status: "Scheduled" | "Completed" | "Draft";
  createdAt: string;
  scheduledFor?: string;
  summary: string;
}

export const DEMO_CAMPAIGNS: DemoCampaign[] = [
  {
    id: "camp-1",
    name: "Seasonal Order Dispatch Notice",
    channel: "WhatsApp Business",
    audience: "Recent Buyers",
    audienceCount: 420,
    status: "Scheduled",
    createdAt: "Today, 09:30 AM",
    scheduledFor: "Tomorrow, 10:00 AM",
    summary: "Order tracking reminder for confirmed dispatches.",
  },
  {
    id: "camp-2",
    name: "Weekend Storefront Update",
    channel: "WhatsApp Business",
    audience: "VIP Customers",
    audienceCount: 185,
    status: "Completed",
    createdAt: "2 days ago",
    summary: "New collection announcement for opted-in VIP contacts.",
  },
  {
    id: "camp-3",
    name: "Service Renewal Reminder",
    channel: "SMS",
    audience: "Active Subscribers",
    audienceCount: 310,
    status: "Draft",
    createdAt: "4 days ago",
    summary: "Friendly reminder ahead of annual service renewal.",
  },
];

export const DEMO_AUDIENCES = [
  { id: "aud-1", name: "Recent Buyers", count: 420, filter: "Tag: Recent Buyer · Opted-in" },
  { id: "aud-2", name: "VIP Customers", count: 185, filter: "Group: VIP · Active 30d" },
  { id: "aud-3", name: "Active Subscribers", count: 310, filter: "Group: Subscribers · Verified" },
];
