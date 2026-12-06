export type DemoChannelType = "whatsapp" | "instagram" | "messenger" | "telegram" | "website";
export type DemoConvStatus = "open" | "unread" | "resolved";

export interface DemoMessage {
  id: string;
  sender: "customer" | "agent" | "note";
  senderName: string;
  content: string;
  timestamp: string;
  status?: "sent" | "delivered" | "read";
}

export interface DemoConversation {
  id: string;
  customerName: string;
  customerIdentifier: string;
  customerEmail: string;
  customerCity: string;
  channelType: DemoChannelType;
  accountName: string;
  status: DemoConvStatus;
  assignedTeam: string;
  assignedAgent: string;
  tags: string[];
  unreadCount: number;
  lastMessageTime: string;
  messages: DemoMessage[];
}

export const INITIAL_DEMO_CONVERSATIONS: DemoConversation[] = [
  {
    id: "conv-1",
    customerName: "Ananya Sharma",
    customerIdentifier: "+91 98XXX X4210",
    customerEmail: "ananya.s@example.com",
    customerCity: "Bengaluru",
    channelType: "whatsapp",
    accountName: "WhatsApp – Support Number",
    status: "open",
    assignedTeam: "Customer Support",
    assignedAgent: "Priya Nair",
    tags: ["Order Update", "Priority"],
    unreadCount: 1,
    lastMessageTime: "2m ago",
    messages: [
      {
        id: "m1",
        sender: "customer",
        senderName: "Ananya Sharma",
        content: "Hi team, I placed order #NX-4092. Can we update the delivery address?",
        timestamp: "10:14 AM",
      },
      {
        id: "m2",
        sender: "agent",
        senderName: "Priya Nair",
        content: "Of course, Ananya. Please share the updated address and I will update it for you.",
        timestamp: "10:16 AM",
        status: "read",
      },
      {
        id: "m3",
        sender: "note",
        senderName: "Rohan Verma (Manager)",
        content: "Verified order status in fulfillment — awaiting updated pin code.",
        timestamp: "10:17 AM",
      },
      {
        id: "m4",
        sender: "customer",
        senderName: "Ananya Sharma",
        content: "Thanks! It is 42 Indiranagar 100ft Road, Bengaluru 560038.",
        timestamp: "10:18 AM",
      },
    ],
  },
  {
    id: "conv-2",
    customerName: "Rohan Malhotra",
    customerIdentifier: "@rohan.malhotra",
    customerEmail: "rohan.m@example.com",
    customerCity: "Mumbai",
    channelType: "instagram",
    accountName: "Instagram – Noxira Official",
    status: "unread",
    assignedTeam: "Sales",
    assignedAgent: "Neha Singh",
    tags: ["Product Inquiry", "Spring Line"],
    unreadCount: 2,
    lastMessageTime: "8m ago",
    messages: [
      {
        id: "m5",
        sender: "customer",
        senderName: "Rohan Malhotra",
        content: "Hi! Is the matte navy travel pack available in medium size?",
        timestamp: "10:09 AM",
      },
      {
        id: "m6",
        sender: "customer",
        senderName: "Rohan Malhotra",
        content: "Also do you ship to Mumbai within 48 hours?",
        timestamp: "10:10 AM",
      },
    ],
  },
  {
    id: "conv-3",
    customerName: "Meera Krishnan",
    customerIdentifier: "fb.me/meerakrishnan",
    customerEmail: "meera.k@example.com",
    customerCity: "Chennai",
    channelType: "messenger",
    accountName: "Facebook – Noxira Store",
    status: "open",
    assignedTeam: "Sales",
    assignedAgent: "Rahul Sharma",
    tags: ["Bulk Order", "B2B"],
    unreadCount: 0,
    lastMessageTime: "24m ago",
    messages: [
      {
        id: "m7",
        sender: "customer",
        senderName: "Meera Krishnan",
        content: "Hello, we need 25 units for our corporate welcome kits.",
        timestamp: "9:48 AM",
      },
      {
        id: "m8",
        sender: "agent",
        senderName: "Rahul Sharma",
        content: "Thanks for reaching out, Meera! I can prepare a custom quote for 25 units.",
        timestamp: "9:52 AM",
        status: "delivered",
      },
    ],
  },
  {
    id: "conv-4",
    customerName: "Kabir Patel",
    customerIdentifier: "+91 97XXX X1190",
    customerEmail: "kabir.p@example.com",
    customerCity: "Ahmedabad",
    channelType: "whatsapp",
    accountName: "WhatsApp – Sales Number",
    status: "resolved",
    assignedTeam: "Customer Support",
    assignedAgent: "Aarav Mehta",
    tags: ["Invoice"],
    unreadCount: 0,
    lastMessageTime: "1h ago",
    messages: [
      {
        id: "m9",
        sender: "customer",
        senderName: "Kabir Patel",
        content: "Could you resend the GST invoice for my last purchase?",
        timestamp: "9:05 AM",
      },
      {
        id: "m10",
        sender: "agent",
        senderName: "Aarav Mehta",
        content: "Sent! Please let us know if you need anything else.",
        timestamp: "9:08 AM",
        status: "read",
      },
    ],
  },
  {
    id: "conv-5",
    customerName: "Vikram Joshi",
    customerIdentifier: "@vikram_j",
    customerEmail: "vikram.j@example.com",
    customerCity: "Pune",
    channelType: "telegram",
    accountName: "Telegram – @NoxiraSupportBot",
    status: "open",
    assignedTeam: "Customer Support",
    assignedAgent: "Priya Nair",
    tags: ["Telegram", "API Setup"],
    unreadCount: 1,
    lastMessageTime: "18m ago",
    messages: [
      {
        id: "m11",
        sender: "customer",
        senderName: "Vikram Joshi",
        content: "Hi, can we connect multiple Telegram bots for different support regions?",
        timestamp: "10:02 AM",
      },
    ],
  },
  {
    id: "conv-6",
    customerName: "Neha Kapoor",
    customerIdentifier: "Website Visitor #482",
    customerEmail: "neha.k@example.com",
    customerCity: "Delhi",
    channelType: "website",
    accountName: "Website Widget – Main Store",
    status: "unread",
    assignedTeam: "Sales",
    assignedAgent: "Rohan Verma",
    tags: ["Website Chat", "Demo"],
    unreadCount: 1,
    lastMessageTime: "4m ago",
    messages: [
      {
        id: "m12",
        sender: "customer",
        senderName: "Neha Kapoor",
        content: "Hello! We have 12 support agents. Which plan fits our team size?",
        timestamp: "10:21 AM",
      },
    ],
  },
];
