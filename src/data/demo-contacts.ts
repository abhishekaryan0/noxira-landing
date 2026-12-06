export interface DemoContact {
  id: string;
  name: string;
  channel: "WhatsApp" | "Instagram" | "Messenger";
  identifier: string;
  email: string;
  city: string;
  group: string;
  tags: string[];
  lastInteraction: string;
  recentNote: string;
}

export const DEMO_CONTACTS: DemoContact[] = [
  {
    id: "ct-1",
    name: "Ananya Sharma",
    channel: "WhatsApp",
    identifier: "+91 98XXX X4210",
    email: "ananya.s@example.com",
    city: "Bengaluru",
    group: "VIP Customers",
    tags: ["Repeat Buyer", "Priority"],
    lastInteraction: "Asked to update delivery address on order #NX-4092 (2m ago)",
    recentNote: "Prefers afternoon delivery updates via WhatsApp.",
  },
  {
    id: "ct-2",
    name: "Rohan Malhotra",
    channel: "Instagram",
    identifier: "@rohan.malhotra",
    email: "rohan.m@example.com",
    city: "Mumbai",
    group: "Social Leads",
    tags: ["Product Inquiry"],
    lastInteraction: "Asked about medium travel pack availability (8m ago)",
    recentNote: "Interested in 48-hour Mumbai shipping.",
  },
  {
    id: "ct-3",
    name: "Meera Krishnan",
    channel: "Messenger",
    identifier: "fb.me/meerakrishnan",
    email: "meera.k@example.com",
    city: "Chennai",
    group: "B2B Buyers",
    tags: ["Bulk Order", "Repeat Buyer"],
    lastInteraction: "Requested quote for 25 corporate welcome kits (24m ago)",
    recentNote: "Handled by Sales Team (Rahul Sharma).",
  },
  {
    id: "ct-4",
    name: "Kabir Patel",
    channel: "WhatsApp",
    identifier: "+91 97XXX X1190",
    email: "kabir.p@example.com",
    city: "Ahmedabad",
    group: "Recent Buyers",
    tags: ["Invoice"],
    lastInteraction: "Received GST invoice copy via WhatsApp Support (1h ago)",
    recentNote: "Resolved by Aarav Mehta.",
  },
];
